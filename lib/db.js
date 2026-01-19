import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "workout.sqlite");
const db = new Database(dbPath);

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS profile (
    id INTEGER PRIMARY KEY,
    name TEXT,
    age INTEGER,
    sex TEXT,
    height_cm INTEGER,
    weight_kg REAL,
    training_level TEXT,
    goal TEXT,
    schedule TEXT,
    session_time TEXT,
    location TEXT,
    limitations TEXT
  );

  CREATE TABLE IF NOT EXISTS workout_plan (
    id INTEGER PRIMARY KEY,
    day_label TEXT,
    title TEXT,
    optional_day INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS workout_exercises (
    id INTEGER PRIMARY KEY,
    plan_id INTEGER,
    exercise TEXT,
    sets INTEGER,
    reps TEXT,
    rpe TEXT,
    notes TEXT,
    FOREIGN KEY(plan_id) REFERENCES workout_plan(id)
  );

  CREATE TABLE IF NOT EXISTS workout_logs (
    id INTEGER PRIMARY KEY,
    plan_id INTEGER,
    workout_date TEXT,
    status TEXT,
    created_at TEXT,
    FOREIGN KEY(plan_id) REFERENCES workout_plan(id)
  );

  CREATE TABLE IF NOT EXISTS exercise_logs (
    id INTEGER PRIMARY KEY,
    workout_log_id INTEGER,
    exercise TEXT,
    weight REAL,
    reps INTEGER,
    rpe REAL,
    set_number INTEGER,
    FOREIGN KEY(workout_log_id) REFERENCES workout_logs(id)
  );

  CREATE TABLE IF NOT EXISTS bodyweight_logs (
    id INTEGER PRIMARY KEY,
    log_date TEXT,
    weight_kg REAL,
    notes TEXT
  );

  CREATE TABLE IF NOT EXISTS weekly_checkins (
    id INTEGER PRIMARY KEY,
    week_start TEXT,
    fatigue INTEGER,
    soreness INTEGER,
    sleep INTEGER,
    stress INTEGER,
    notes TEXT,
    created_at TEXT
  );
`);

export default db;
