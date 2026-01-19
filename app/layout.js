import "../styles/globals.css";
import Navigation from "./components/Navigation";

export const metadata = {
  title: "Kişisel Antrenman Planlayıcı",
  description: "Kişiselleştirilmiş antrenman planlama ve takip panosu"
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <Navigation />
        <main>{children}</main>
        <footer className="footer">Rekompozisyon hedefin için tasarlandı — istikrarlı kal.</footer>
      </body>
    </html>
  );
}
