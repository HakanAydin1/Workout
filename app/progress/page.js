const lifts = ["Bench Press", "Back Squat", "Row"];

export default function ProgressPage() {
  return (
    <div className="grid" style={{ gap: 24 }}>
      <section className="card">
        <h2>İlerleme</h2>
        <p className="muted">Zaman içinde güç, hacim ve vücut ağırlığı trendlerini incele.</p>
      </section>

      <section className="grid cols-3">
        {lifts.map((lift) => (
          <div className="card" key={lift}>
            <h3>{lift}</h3>
            <div className="chart">Güç trendi</div>
          </div>
        ))}
      </section>

      <section className="grid cols-2">
        <div className="card">
          <h3>Hacim Trendi</h3>
          <div className="chart">Set × tekrar × yük</div>
          <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
            <button className="btn secondary">Hafta</button>
            <button className="btn secondary">Ay</button>
            <button className="btn secondary">3 Ay</button>
          </div>
        </div>
        <div className="card">
          <h3>Vücut Ağırlığı Trendi</h3>
          <div className="chart">Manuel girişler</div>
          <p className="muted" style={{ marginTop: 8 }}>
            Son: 89.2 kg — ayda 0.4 kg düşüş.
          </p>
        </div>
      </section>
    </div>
  );
}
