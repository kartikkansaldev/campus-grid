-- Run this once in the Supabase SQL Editor (Dashboard > SQL Editor).
-- The JS client (anon key) can't run DDL, so this part of the clubs/campus_clubs
-- consolidation has to be applied manually.
--
-- Context: club_reviews_update.sql previously dropped and recreated club_reviews
-- with columns (author, review_text, created_at) referencing campus_clubs(id).
-- ClubDetail.jsx's actual code has always written/read (user_name, initials, text, date)
-- referencing clubs(id) -- so every club review submission has been silently failing.
-- The data migration (already run) moved the real 44 clubs into `clubs` and retired
-- campus_clubs as a data source in the app. This script finishes the cleanup:
--   1. Restores club_reviews to the schema ClubDetail.jsx actually uses.
--   2. Drops the now-unused campus_clubs table and its orphaned trigger/function.
--   3. Drops club_members, a table from an old migration that nothing in the app reads.

DROP TABLE IF EXISTS club_reviews CASCADE;
DROP FUNCTION IF EXISTS update_club_rating() CASCADE;

CREATE TABLE club_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id TEXT REFERENCES clubs(id) ON DELETE CASCADE,
  user_name TEXT,
  initials TEXT,
  rating INTEGER,
  text TEXT,
  date DATE
);

DROP TABLE IF EXISTS club_members CASCADE;
DROP TABLE IF EXISTS campus_clubs CASCADE;
