-- Keeps the promise in section 9 of the privacy policy: recordings of
-- monimata.ng go after 30 days, and the rest of a visit within two years.
-- Umami has no setting for this.
--
-- Run this file once in Umami's own database. Coolify then calls the function
-- every day: the README says how. It leaves other websites in the same Umami
-- alone. The tables are Umami 3.5.1's, so check them when you update it.
CREATE OR REPLACE FUNCTION delete_old_visits() RETURNS text
LANGUAGE plpgsql AS $$
DECLARE
  ours constant uuid := 'c21c5316-f13f-4c50-b59b-5cdd177a17ad';
  -- It runs once a day, so a day early is never late.
  recordings constant timestamptz := now() - interval '29 days';
  visits constant timestamptz := now() - interval '2 years' + interval '1 day';
  gone_recordings integer;
  gone_visits integer;
BEGIN
  DELETE FROM session_replay WHERE website_id = ours AND created_at < recordings;
  GET DIAGNOSTICS gone_recordings = ROW_COUNT;
  -- Saving a recording in Umami only names it. It still goes.
  DELETE FROM session_replay_saved WHERE website_id = ours AND created_at < recordings;
  DELETE FROM heatmap_event WHERE website_id = ours AND created_at < recordings;

  DELETE FROM event_data WHERE website_id = ours AND created_at < visits;
  DELETE FROM revenue WHERE website_id = ours AND created_at < visits;
  DELETE FROM error_event WHERE website_id = ours AND created_at < visits;
  DELETE FROM website_event WHERE website_id = ours AND created_at < visits;
  GET DIAGNOSTICS gone_visits = ROW_COUNT;

  -- What describes a visitor or an error goes with the last of it.
  DELETE FROM session s WHERE website_id = ours AND created_at < visits
    AND NOT EXISTS (SELECT FROM website_event e WHERE e.session_id = s.session_id);
  DELETE FROM session_data d WHERE website_id = ours AND created_at < visits
    AND NOT EXISTS (SELECT FROM session s WHERE s.session_id = d.session_id);
  DELETE FROM session_link l WHERE website_id = ours AND created_at < visits
    AND NOT EXISTS (SELECT FROM session s WHERE s.session_id = l.session_id);
  DELETE FROM error_issue i WHERE website_id = ours AND created_at < visits
    AND NOT EXISTS (SELECT FROM error_event e WHERE e.issue_id = i.issue_id);

  RETURN format('Deleted %s pieces of recordings and %s events.', gone_recordings, gone_visits);
END
$$;
