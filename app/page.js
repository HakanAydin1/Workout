export default function Home() {
  return (
    <div className="grid" style={{ gap: 28 }}>
      <section className="hero">
        <div className="badge">Hedef: Rekompozisyon</div>
        <h1>Tekrar hoş geldin. Bugün hareket etmek için harika bir gün.</h1>
        <p>
          Planın haftada 4–5 gün ve 45–60 dakika (ideal 45) seanslar için hazırlandı.
          Hedef RPE&apos;yi tuttur, kaliteli tekrarlar yap ve istikrarlı ilerle.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button className="btn primary">Hızlı Kayıt Başlat</button>
          <button className="btn secondary">Bugünün Antrenmanını Gör</button>
        </div>
      </section>

      <section className="grid cols-3">
        <div className="card">
          <h3>Bugünün Antrenmanı</h3>
          <p className="muted">Üst İtiş — Bench, Incline, Omuz.</p>
          <div style={{ marginTop: 12 }}>
            <span className="tag">RPE odağı</span>
          </div>
        </div>
        <div className="card">
          <h3>Haftalık Tamamlama</h3>
          <p className="muted">5 seansın 3&apos;ü kaydedildi.</p>
          <div className="chart">İlerleme çubuğu</div>
        </div>
        <div className="card">
          <h3>Hızlı İstatistik</h3>
          <ul>
            <li>Vücut ağırlığı trendi: ayda -0.4 kg</li>
            <li>Bu hafta antrenman: 3</li>
          </ul>
        </div>
      </section>

      <section className="grid cols-2">
        <div className="card">
          <h3>Plan Odağı</h3>
          <p className="muted">
            Bileşik hareket ağırlıklı plan ve zayıf noktalar/kol/kondisyon için 1 opsiyonel
            gün. Hedef RPE&apos;de üst tekrar sınırına iki seans üst üste ulaştıysan 2.5 kg ekle.
          </p>
        </div>
        <div className="card">
          <h3>Otomatik Öneriler</h3>
          <div className="notice">
            Bench Press: 2 seanstır RPE 7 ile 8 tekrar yaptın. Bir sonraki seans 2.5 kg ekle.
          </div>
          <div className="notice" style={{ marginTop: 12, background: "#fee2e2", color: "#991b1b" }}>
            Squat: RPE hedefin 1–2 puan üzerinde. 2.5–5 kg azalt veya 1 set düşürerek toparlan.
          </div>
        </div>
      </section>
    </div>
  );
}
