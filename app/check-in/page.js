export default function CheckInPage() {
  return (
    <div className="grid" style={{ gap: 24 }}>
      <section className="card">
        <h2>Haftalık Kontrol</h2>
        <p className="muted">Toparlanma metriklerini haftada bir kez kaydet.</p>
      </section>

      <section className="grid cols-2">
        <div className="card">
          <h3>Kontrol Formu</h3>
          <div className="form-grid">
            <div>
              <label htmlFor="fatigue">Yorgunluk (1–10)</label>
              <input id="fatigue" type="number" min="1" max="10" defaultValue="5" />
            </div>
            <div>
              <label htmlFor="soreness">Kas Ağrısı (1–10)</label>
              <input id="soreness" type="number" min="1" max="10" defaultValue="4" />
            </div>
            <div>
              <label htmlFor="sleep">Uyku (1–10)</label>
              <input id="sleep" type="number" min="1" max="10" defaultValue="7" />
            </div>
            <div>
              <label htmlFor="stress">Stres (1–10)</label>
              <input id="stress" type="number" min="1" max="10" defaultValue="4" />
            </div>
            <div>
              <label htmlFor="notes">Notlar</label>
              <textarea id="notes" rows="3" placeholder="İsteğe bağlı notlar..."></textarea>
            </div>
            <button className="btn primary">Kontrolü Kaydet</button>
          </div>
        </div>
        <div className="card">
          <h3>Öneriler</h3>
          <div className="notice">
            Yorgunluk orta, uyku iyi. Hacmi koru ve ana liftlerde yoğunluğu artır.
          </div>
          <div className="notice" style={{ marginTop: 12, background: "#e0f2fe", color: "#0369a1" }}>
            Yorgunluk artar ve uyku düşerse, %30–40 daha düşük hacimli bir deload planla.
          </div>
        </div>
      </section>
    </div>
  );
}
