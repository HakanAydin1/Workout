# Kişisel Antrenman Planlayıcı Paneli

Next.js ve SQLite ile oluşturulmuş, tek kullanıcıya özel temiz bir antrenman planlama + takip sitesi. Arayüz, masaüstü ve mobilde hızlı gezinme ve kolay kayıt için optimize edilmiştir.

## Özellikler
- Hızlı istatistikler ve öneriler içeren ana panel.
- Haftalık planlayıcı (opsiyonel Gün 5 dahil).
- Hızlı antrenman kaydı ve tamamlama durumu.
- Güç, hacim ve vücut ağırlığı trendleri.
- Haftalık kontrol formu ve toparlanma önerileri.

## Proje Yapısı
```
app/
  api/
    bodyweight/route.js
    checkins/route.js
    logs/route.js
    plan/route.js
    seed/route.js
  check-in/page.js
  components/Navigation.js
  log/page.js
  program/page.js
  progress/page.js
  layout.js
  page.js
lib/
  db.js
scripts/
  seed.js
styles/
  globals.css
```

## Veritabanı Şeması (SQLite)
- **profile**: kişisel profil ve hedef bilgileri.
- **workout_plan**: plan günleri (opsiyonel gün destekler).
- **workout_exercises**: plan günlerine bağlı egzersizler.
- **workout_logs**: seans düzeyi kayıtlar ve durumlar.
- **exercise_logs**: set bazında performans (ağırlık, tekrar, gerçek RPE).
- **bodyweight_logs**: manuel vücut ağırlığı girişleri.
- **weekly_checkins**: toparlanma metrikleri.

Şema, ilk çalıştırmada `lib/db.js` tarafından oluşturulur.

## API Rotaları
| Rota | Metot | Amaç |
| --- | --- | --- |
| `/api/seed` | GET | Profil + plan başlangıç verisini getirir. |
| `/api/plan` | GET/POST | Plan günlerini okur veya ekler. |
| `/api/logs` | GET/POST | Antrenman seanslarını okur veya ekler. |
| `/api/checkins` | GET/POST | Haftalık kontrol verilerini okur veya ekler. |
| `/api/bodyweight` | GET/POST | Vücut ağırlığı girişlerini okur veya ekler. |

## Kurulum
1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
2. SQLite veritabanını oluşturun ve varsayılan verileri yükleyin:
   ```bash
   npm run seed
   ```
3. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```
4. [http://localhost:3000](http://localhost:3000) adresini açın.

## Dağıtım
- `npm run build` ve `npm start` çalıştırın.
- SQLite dosyasının (`workout.sqlite`) barındırma ortamında kalıcı olduğundan emin olun.

## Notlar
Bu proje tek kullanıcıya özel, kişisel kullanım içindir; çok kullanıcılı SaaS değildir.
