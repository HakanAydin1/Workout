const days = [
  {
    day: "Gün 1",
    title: "Üst İtiş",
    exercises: [
      "Barbell Bench Press — 4×5–8 @ RPE 7–8",
      "Incline DB Press — 3×8–10 @ RPE 8",
      "Seated DB Shoulder Press — 3×6–10 @ RPE 7.5–8",
      "Cable Lateral Raise — 3×12–15 @ RPE 8–9",
      "Triceps Pushdown — 3×10–15 @ RPE 8"
    ]
  },
  {
    day: "Gün 2",
    title: "Alt Vücut",
    exercises: [
      "Back Squat — 4×4–6 @ RPE 7–8",
      "Romanian Deadlift — 3×6–10 @ RPE 7.5–8",
      "Leg Press — 3×10–12 @ RPE 8",
      "Seated Leg Curl — 3×10–15 @ RPE 8–9",
      "Standing Calf Raise — 3×8–12 @ RPE 8"
    ]
  },
  {
    day: "Gün 3",
    title: "Üst Çekiş",
    exercises: [
      "Pull-up / Lat Pulldown — 4×6–10 @ RPE 7.5–8",
      "Row (barbell veya chest-supported) — 3×6–10 @ RPE 8",
      "Tek Kol DB Row — 3×8–12 @ RPE 8",
      "Face Pull — 3×12–15 @ RPE 8–9",
      "EZ-Bar Curl — 3×8–12 @ RPE 8"
    ]
  },
  {
    day: "Gün 4",
    title: "Tam Vücut + Metabolik",
    exercises: [
      "Deadlift / Trap Bar Deadlift — 3×3–5 @ RPE 7",
      "DB Walking Lunge — 3×10–12/bacak @ RPE 8",
      "Machine Chest Press — 3×10–12 @ RPE 8",
      "Cable Row — 3×12 @ RPE 8",
      "Bitirici: interval (bisiklet/row/sled)"
    ]
  },
  {
    day: "Gün 5",
    title: "Opsiyonel — Kol / Kondisyon / Zayıf Noktalar",
    exercises: ["Düzenlenebilir gün: ihtiyaca göre egzersiz ekle veya değiştir."]
  }
];

export default function ProgramPage() {
  return (
    <div className="grid" style={{ gap: 24 }}>
      <section className="card">
        <h2>Haftalık Plan</h2>
        <p className="muted">
          Plan haftada 4–5 seans için tasarlandı. Gün 5&apos;i aç/kapat veya toparlanmana göre
          günleri düzenle. Çoğu çalışma setini RPE 7–9 aralığında tut.
        </p>
      </section>

      <section className="grid cols-2">
        {days.map((day) => (
          <div className="card" key={day.day}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <h3>{day.day}</h3>
                <p className="muted">{day.title}</p>
              </div>
              {day.day === "Gün 5" && <span className="tag">Opsiyonel</span>}
            </div>
            <ul style={{ marginTop: 12, paddingLeft: 18 }}>
              {day.exercises.map((exercise) => (
                <li key={exercise}>{exercise}</li>
              ))}
            </ul>
            <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button className="btn secondary">Egzersiz Ekle</button>
              <button className="btn secondary">Set/Tekrar Düzenle</button>
              {day.day === "Gün 5" && <button className="btn secondary">Gün 5&apos;i Aç/Kapat</button>}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
