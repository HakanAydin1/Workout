import db from "../../../lib/db";

export async function GET() {
  const logs = db
    .prepare(
      `SELECT workout_logs.*, workout_plan.day_label, workout_plan.title
       FROM workout_logs
       LEFT JOIN workout_plan ON workout_logs.plan_id = workout_plan.id
       ORDER BY workout_date DESC`
    )
    .all();
  return Response.json({ logs });
}

export async function POST(request) {
  const payload = await request.json();
  const { planId, workoutDate, status } = payload;
  const result = db
    .prepare(
      `INSERT INTO workout_logs (plan_id, workout_date, status, created_at)
       VALUES (?, ?, ?, ?)`
    )
    .run(planId, workoutDate, status, new Date().toISOString());
  return Response.json({ id: result.lastInsertRowid });
}
