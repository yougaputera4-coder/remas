import { Link } from "react-router-dom";
import { ArrowRight, Sparkle } from "lucide-react";
import { useReveal, useCountUp } from "../hooks/useReveal";

const stats = [
  { value: 50, suffix: "+", label: "Anggota Aktif" },
  { value: 20, suffix: "+", label: "Kegiatan" },
  { value: 10, suffix: "+", label: "Program" },
  { value: 5, suffix: "+", label: "Tahun Berkarya" },
];

function StatItem({ value, suffix, label, inView }) {
  const count = useCountUp(value, inView);
  return (
    <div className="flex flex-col items-center sm:items-start">
      <span className="text-3xl md:text-4xl font-bold text-white font-heading">
        {count}
        <span className="text-gold">{suffix}</span>
      </span>
      <span className="text-xs md:text-sm text-white/60 mt-1">{label}</span>
    </div>
  );
}

export default function Hero() {
  const [ref, inView] = useReveal(0.3);

  return (
    <section className="relative bg-brand-gradient overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28">
      <div className="absolute inset-0 islamic-pattern opacity-[0.07] pointer-events-none" />
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gold/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-emerald/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-app relative grid lg:grid-cols-2 gap-14 items-center">
        <div className="text-center lg:text-left">
          <span className="eyebrow justify-center lg:justify-start mb-5 text-gold">
            <Sparkle className="w-3.5 h-3.5" />
            Remaja Masjid Al-Ikhlas
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white leading-[1.12] mb-6">
            Bergerak Bersama,
            <br />
            <span className="text-gold">Berkarya untuk Umat</span>
          </h1>
          <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-9">
            Membangun generasi muda yang berakhlak, aktif, kreatif, dan bermanfaat melalui kegiatan
            masjid dan masyarakat.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link to="/kegiatan" className="btn-gold w-full sm:w-auto">
              Lihat Kegiatan <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/tentang"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/25 px-7 py-3.5 font-heading font-semibold text-white text-sm tracking-wide transition-all duration-300 hover:border-gold hover:text-gold w-full sm:w-auto"
            >
              Tentang Kami
            </Link>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/10 aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1519817650390-64a93db51149?w=900&q=80"
              alt="Masjid Al-Ikhlas"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-8 -left-8 card-surface !bg-white p-5 shadow-gold w-52">
            <p className="text-primary font-heading font-bold text-2xl leading-none">5+</p>
            <p className="text-ink/60 text-xs mt-1">Tahun mengabdi untuk kemakmuran masjid</p>
          </div>
        </div>
      </div>

      <div
        ref={ref}
        className="container-app relative grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-10 border-t border-white/10"
      >
        {stats.map((s) => (
          <StatItem key={s.label} {...s} inView={inView} />
        ))}
      </div>
    </section>
  );
}
