"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/program", label: "Programım" },
  { href: "/log", label: "Antrenman Kaydı" },
  { href: "/progress", label: "İlerleme" },
  { href: "/check-in", label: "Haftalık Kontrol" }
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav>
      <div className="nav-inner">
        <div>
          <strong>Antrenman Kontrol Merkezi</strong>
          <div className="muted" style={{ fontSize: 12 }}>
            26 • 178 cm • 90 kg • Orta Seviye
          </div>
        </div>
        <div className="nav-links">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? "active" : ""}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
