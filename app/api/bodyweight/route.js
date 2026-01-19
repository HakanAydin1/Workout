import db from "../../../lib/db";

export async function GET() {
  const bodyweight = db
    .prepare("SELECT * FROM bodyweight_logs ORDER BY log_date DESC")
    .all();
  return Response.json({ bodyweight });
}

export async function POST(request) {
  const payload = await request.json();
  const { logDate, weightKg, notes } = payload;
  const result = db
    .prepare("INSERT INTO bodyweight_logs (log_date, weight_kg, notes) VALUES (?, ?, ?)")
    .run(logDate, weightKg, notes);
  return Response.json({ id: result.lastInsertRowid });
}
