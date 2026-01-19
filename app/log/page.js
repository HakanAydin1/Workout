export default function LogPage() {
  return (
    <div className="grid" style={{ gap: 24 }}>
      <section className="card">
        <h2>Antrenman Kaydı</h2>
        <p className="muted">Bir günü seç ve set bazında performansı hızlıca kaydet.</p>
      </section>

      <section className="grid cols-2">
        <div className="card">
          <h3>Seans Seç</h3>
          <div className="form-grid">
            <div>
              <label htmlFor="day">Antrenman Günü</label>
              <select id="day">
                <option>Gün 1 — Üst İtiş</option>
                <option>Gün 2 — Alt Vücut</option>
                <option>Gün 3 — Üst Çekiş</option>
                <option>Gün 4 — Tam Vücut + Metabolik</option>
                <option>Gün 5 — Opsiyonel</option>
              </select>
            </div>
            <div>
              <label htmlFor="status">Durum</label>
              <select id="status">
                <option>Devam ediyor</option>
                <option>Tamamlandı</option>
                <option>Atlandı</option>
              </select>
            </div>
            <button className="btn primary">Seansı Başlat</button>
          </div>
        </div>

        <div className="card">
          <h3>Hızlı Kayıt</h3>
          <p className="muted">Her egzersiz için: ağırlık, tekrar, gerçek RPE.</p>
          <table className="table">
            <thead>
              <tr>
                <th>Egzersiz</th>
                <th>Set</th>
                <th>Ağırlık</th>
                <th>Tekrar</th>
                <th>RPE</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Bench Press</td>
                <td>1</td>
                <td>85 kg</td>
                <td>6</td>
                <td>7.5</td>
              </tr>
              <tr>
                <td>Bench Press</td>
                <td>2</td>
                <td>85 kg</td>
                <td>6</td>
                <td>8</td>
              </tr>
              <tr>
                <td>Incline DB</td>
                <td>1</td>
                <td>28 kg</td>
                <td>9</td>
                <td>8</td>
              </tr>
            </tbody>
          </table>
          <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button className="btn secondary">Set Ekle</button>
            <button className="btn primary">Antrenmanı Kaydet</button>
          </div>
        </div>
      </section>
    </div>
  );
}
