import { Link } from "react-router-dom";
import { Home, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="pt-40 pb-24 container-app text-center min-h-[60vh] flex flex-col items-center justify-center">
      <span className="w-16 h-16 rounded-2xl bg-brand-gradient flex items-center justify-center mb-6">
        <Compass className="w-8 h-8 text-gold" />
      </span>
      <h1 className="text-5xl font-bold text-primary dark:text-white mb-3">404</h1>
      <p className="text-ink/60 dark:text-white/60 mb-8 max-w-md">
        Halaman yang kamu cari tidak ditemukan atau mungkin telah dipindahkan.
      </p>
      <Link to="/" className="btn-primary">
        <Home className="w-4 h-4" /> Kembali ke Beranda
      </Link>
    </div>
  );
}
