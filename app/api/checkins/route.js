import db from "../../../lib/db";

export async function GET() {
  const checkins = db
    .prepare("SELECT * FROM weekly_checkins ORDER BY week_start DESC")
    .all();
  return Response.json({ checkins });
}

export async function POST(request) {
  const payload = await request.json();
  const { weekStart, fatigue, soreness, sleep, stress, notes } = payload;
  const result = db
    .prepare(
      `INSERT INTO weekly_checkins
        (week_start, fatigue, soreness, sleep, stress, notes, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(weekStart, fatigue, soreness, sleep, stress, notes, new Date().toISOString());
  return Response.json({ id: result.lastInsertRowid });
}
