import db from "../../../lib/db";

export async function GET() {
  const plan = db
    .prepare(
      `SELECT workout_plan.id, workout_plan.day_label, workout_plan.title, workout_plan.optional_day,
              workout_exercises.id as exercise_id, workout_exercises.exercise, workout_exercises.sets,
              workout_exercises.reps, workout_exercises.rpe, workout_exercises.notes
       FROM workout_plan
       LEFT JOIN workout_exercises ON workout_plan.id = workout_exercises.plan_id
       ORDER BY workout_plan.id, workout_exercises.id`
    )
    .all();
  return Response.json({ plan });
}

export async function POST(request) {
  const payload = await request.json();
  const { dayLabel, title, optionalDay } = payload;
  const result = db
    .prepare("INSERT INTO workout_plan (day_label, title, optional_day) VALUES (?, ?, ?)")
    .run(dayLabel, title, optionalDay ? 1 : 0);
  return Response.json({ id: result.lastInsertRowid });
}
