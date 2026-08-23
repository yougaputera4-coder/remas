import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, Moon, Sun, Gem } from "lucide-react";
import { useTheme } from "../hooks/ThemeContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/tentang", label: "Tentang Kami" },
  { to: "/kegiatan", label: "Kegiatan" },
  { to: "/pengurus", label: "Pengurus" },
  { to: "/program", label: "Program" },
  { to: "/galeri", label: "Galeri" },
  { to: "/berita", label: "Berita" },
  { to: "/kontak", label: "Kontak" },
];

export default function Navbar({ onJoinClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-darkbg/90 backdrop-blur-md shadow-soft py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="container-app flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
          <span className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
            <Gem className="w-5 h-5 text-gold" strokeWidth={1.75} />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={`font-heading font-bold text-lg tracking-wide transition-colors ${
                scrolled ? "text-primary dark:text-white" : "text-primary dark:text-white"
              }`}
            >
              REMAS
            </span>
            <span className="text-[10px] tracking-[0.15em] uppercase text-gold-dark dark:text-gold">
              Remaja Masjid
            </span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                  isActive
                    ? "text-gold-dark dark:text-gold"
                    : "text-ink/70 dark:text-white/75 hover:text-primary dark:hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 bg-gold rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label="Ganti mode tampilan"
            className="w-10 h-10 rounded-full flex items-center justify-center text-ink/60 dark:text-white/70 hover:bg-primary/5 dark:hover:bg-white/10 transition-colors"
          >
            {dark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          </button>
          <button onClick={onJoinClick} className="btn-gold !py-3 !px-6 text-xs">
            Gabung Bersama Kami
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggle}
            aria-label="Ganti mode tampilan"
            className="w-10 h-10 rounded-full flex items-center justify-center text-ink/60 dark:text-white/70"
          >
            {dark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            className="w-10 h-10 rounded-full flex items-center justify-center text-primary dark:text-white bg-primary/5 dark:bg-white/10"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          open ? "max-h-[560px] opacity-100 mt-4" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container-app flex flex-col gap-1 bg-white dark:bg-darkbg-card rounded-2xl shadow-soft border border-primary/[0.06] dark:border-white/[0.06] p-3">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-gold/10 text-gold-dark dark:text-gold"
                    : "text-ink/75 dark:text-white/75 hover:bg-primary/5 dark:hover:bg-white/5"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              onJoinClick();
            }}
            className="btn-gold mt-2 w-full"
          >
            Gabung Bersama Kami
          </button>
        </div>
      </div>
    </header>
  );
}
