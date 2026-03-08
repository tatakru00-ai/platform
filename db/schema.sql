-- ============================================
-- studio. platform — Database Schema
-- Day 1: Core tables for MVP
-- ============================================

-- Users: students, curators, admins
CREATE TABLE IF NOT EXISTS users (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  email       TEXT    NOT NULL UNIQUE,
  password    TEXT    NOT NULL,           -- bcrypt hash
  role        TEXT    NOT NULL DEFAULT 'student',  -- 'admin', 'curator', 'student'
  first_name  TEXT    DEFAULT '',
  last_name   TEXT    DEFAULT '',
  telegram    TEXT    DEFAULT '',
  avatar_url  TEXT    DEFAULT '',
  created_at  TEXT    DEFAULT (datetime('now'))
);

-- Modules: course sections
CREATE TABLE IF NOT EXISTS modules (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  num         INTEGER NOT NULL UNIQUE,   -- display order (1, 2, 3...)
  title       TEXT    NOT NULL,
  published   INTEGER NOT NULL DEFAULT 0, -- 0 = draft, 1 = published
  congrats    TEXT    DEFAULT '',         -- congratulation text on completion
  created_at  TEXT    DEFAULT (datetime('now'))
);

-- Lessons: materials inside modules
CREATE TABLE IF NOT EXISTS lessons (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  module_id   INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  title       TEXT    NOT NULL,
  type        TEXT    NOT NULL DEFAULT 'video',  -- video, practice, quiz, workshop, stream, tea
  video_url   TEXT    DEFAULT '',
  description TEXT    DEFAULT '',
  sort_order  INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT    DEFAULT (datetime('now'))
);

-- Progress: which lessons each student completed
CREATE TABLE IF NOT EXISTS progress (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id   INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed   INTEGER NOT NULL DEFAULT 1,
  completed_at TEXT   DEFAULT (datetime('now')),
  UNIQUE(user_id, lesson_id)
);

-- Indexes for fast queries
CREATE INDEX IF NOT EXISTS idx_lessons_module ON lessons(module_id);
CREATE INDEX IF NOT EXISTS idx_progress_user  ON progress(user_id);
CREATE INDEX IF NOT EXISTS idx_progress_lesson ON progress(lesson_id);
CREATE INDEX IF NOT EXISTS idx_users_email    ON users(email);
