import { Link } from "react-router-dom";
import { Instagram, Youtube, MessageCircle, Gem, MapPin, Mail } from "lucide-react";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/tentang", label: "Tentang" },
  { to: "/kegiatan", label: "Kegiatan" },
  { to: "/program", label: "Program" },
  { to: "/galeri", label: "Galeri" },
  { to: "/berita", label: "Berita" },
  { to: "/kontak", label: "Kontak" },
];

export default function Footer() {
  return (
    <footer className="relative bg-primary-dark text-white overflow-hidden">
      <div className="absolute inset-0 islamic-pattern opacity-[0.06] pointer-events-none" />
      <div className="container-app relative section-py !py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2.5 mb-4 w-fit">
            <span className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center">
              <Gem className="w-5 h-5 text-gold" strokeWidth={1.75} />
            </span>
            <span className="font-heading font-bold text-lg">REMAS</span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed max-w-sm">
            "Bergerak Bersama, Berkarya untuk Umat." Wadah generasi muda untuk belajar, berkarya, dan
            berkontribusi melalui kegiatan masjid serta masyarakat.
          </p>
          <div className="flex items-center gap-3 mt-6">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram REMAS" className="w-9 h-9 rounded-full bg-white/5 hover:bg-gold hover:text-primary-dark flex items-center justify-center transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" aria-label="WhatsApp REMAS" className="w-9 h-9 rounded-full bg-white/5 hover:bg-gold hover:text-primary-dark flex items-center justify-center transition-colors">
              <MessageCircle className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube REMAS" className="w-9 h-9 rounded-full bg-white/5 hover:bg-gold hover:text-primary-dark flex items-center justify-center transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-sm tracking-wide text-gold mb-4">Navigasi</h4>
          <ul className="space-y-2.5">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-white/60 hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-sm tracking-wide text-gold mb-4">Kontak</h4>
          <ul className="space-y-3 text-sm text-white/60">
            <li className="flex gap-2.5">
              <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
              Jl. Masjid Al-Ikhlas No. 10, Pasuruan, Jawa Timur
            </li>
            <li className="flex gap-2.5">
              <Mail className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
              remas.alikhlas@gmail.com
            </li>
          </ul>
        </div>
      </div>

      <div className="islamic-divider relative" />

      <div className="container-app relative py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-white/45">© 2026 REMAS. All Rights Reserved.</p>
        <p className="text-xs text-white/45">Dibuat dengan ❤ untuk kemakmuran umat</p>
      </div>
    </footer>
  );
}
