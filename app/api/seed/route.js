import db from "../../../lib/db";

export async function GET() {
  const profile = db.prepare("SELECT * FROM profile LIMIT 1").get();
  const plan = db
    .prepare(
      `SELECT workout_plan.id, workout_plan.day_label, workout_plan.title, workout_plan.optional_day,
              workout_exercises.exercise, workout_exercises.sets, workout_exercises.reps, workout_exercises.rpe
       FROM workout_plan
       JOIN workout_exercises ON workout_plan.id = workout_exercises.plan_id
       ORDER BY workout_plan.id, workout_exercises.id`
    )
    .all();

  return Response.json({ profile, plan });
}
