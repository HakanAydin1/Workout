const Database = require("better-sqlite3");
const path = require("path");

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

db.exec("DELETE FROM profile");
db.exec("DELETE FROM workout_plan");
db.exec("DELETE FROM workout_exercises");
db.exec("DELETE FROM bodyweight_logs");
db.exec("DELETE FROM weekly_checkins");

db.prepare(
  `INSERT INTO profile
    (id, name, age, sex, height_cm, weight_kg, training_level, goal, schedule, session_time, location, limitations)
    VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
).run(
  "Kişisel Sporcu",
  26,
  "Erkek",
  178,
  90,
  "Orta Seviye",
  "Yağ yakımı + kas kazanımı (rekompozisyon)",
  "Haftada 4–5 gün",
  "45–60 dakika (ideal 45)",
  "Spor salonu",
  "Yok"
);

const planDays = [
  {
    dayLabel: "Gün 1",
    title: "Üst İtiş",
    optional: 0,
    exercises: [
      ["Barbell Bench Press", 4, "5–8", "RPE 7–8", ""],
      ["Incline DB Press", 3, "8–10", "RPE 8", ""],
      ["Seated DB Shoulder Press", 3, "6–10", "RPE 7.5–8", ""],
      ["Cable Lateral Raise", 3, "12–15", "RPE 8–9", ""],
      ["Triceps Pushdown", 3, "10–15", "RPE 8", ""]
    ]
  },
  {
    dayLabel: "Gün 2",
    title: "Alt Vücut",
    optional: 0,
    exercises: [
      ["Back Squat", 4, "4–6", "RPE 7–8", ""],
      ["Romanian Deadlift", 3, "6–10", "RPE 7.5–8", ""],
      ["Leg Press", 3, "10–12", "RPE 8", ""],
      ["Seated Leg Curl", 3, "10–15", "RPE 8–9", ""],
      ["Standing Calf Raise", 3, "8–12", "RPE 8", ""]
    ]
  },
  {
    dayLabel: "Gün 3",
    title: "Üst Çekiş",
    optional: 0,
    exercises: [
      ["Pull-up / Lat Pulldown", 4, "6–10", "RPE 7.5–8", ""],
      ["Row (barbell veya chest-supported)", 3, "6–10", "RPE 8", ""],
      ["Tek Kol DB Row", 3, "8–12", "RPE 8", ""],
      ["Face Pull", 3, "12–15", "RPE 8–9", ""],
      ["EZ-Bar Curl", 3, "8–12", "RPE 8", ""]
    ]
  },
  {
    dayLabel: "Gün 4",
    title: "Tam Vücut + Metabolik",
    optional: 0,
    exercises: [
      ["Deadlift / Trap Bar Deadlift", 3, "3–5", "RPE 7", ""],
      ["DB Walking Lunge", 3, "10–12/bacak", "RPE 8", ""],
      ["Machine Chest Press", 3, "10–12", "RPE 8", ""],
      ["Cable Row", 3, "12", "RPE 8", ""],
      ["Bitirici: interval (bisiklet/row/sled)", 1, "8–12 dk", "RPE 7", "Kondisyon bitirici"]
    ]
  },
  {
    dayLabel: "Gün 5",
    title: "Opsiyonel - Kol / Kondisyon / Zayıf Noktalar",
    optional: 1,
    exercises: [["Kol / Kondisyon / Zayıf Noktalar", 3, "8–12", "RPE 8", "İhtiyaca göre düzenle"]]
  }
];

const planInsert = db.prepare(
  "INSERT INTO workout_plan (day_label, title, optional_day) VALUES (?, ?, ?)"
);
const exerciseInsert = db.prepare(
  "INSERT INTO workout_exercises (plan_id, exercise, sets, reps, rpe, notes) VALUES (?, ?, ?, ?, ?, ?)"
);

planDays.forEach((day) => {
  const info = planInsert.run(day.dayLabel, day.title, day.optional);
  day.exercises.forEach((exercise) => {
    exerciseInsert.run(info.lastInsertRowid, ...exercise);
  });
});

const bwInsert = db.prepare(
  "INSERT INTO bodyweight_logs (log_date, weight_kg, notes) VALUES (?, ?, ?)"
);
const today = new Date();
for (let i = 0; i < 6; i += 1) {
  const logDate = new Date(today);
  logDate.setDate(today.getDate() - i * 7);
  bwInsert.run(logDate.toISOString().slice(0, 10), 90 - i * 0.4, "Haftalık kontrol");
}

const checkinInsert = db.prepare(
  `INSERT INTO weekly_checkins
    (week_start, fatigue, soreness, sleep, stress, notes, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)`
);

checkinInsert.run(
  new Date(today).toISOString().slice(0, 10),
  5,
  4,
  7,
  4,
  "Genel olarak iyi hissediliyor; istikrarı koru.",
  new Date().toISOString()
);

console.log("workout.sqlite hazırlandı");
