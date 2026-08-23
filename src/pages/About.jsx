import { Eye, Target, Sparkles, Users2, HeartHandshake, ShieldCheck } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import Card from "../components/Card";
import { useReveal } from "../hooks/useReveal";

const missions = [
  { icon: Sparkles, text: "Meningkatkan kegiatan keagamaan generasi muda" },
  { icon: Users2, text: "Mengembangkan kreativitas anggota" },
  { icon: HeartHandshake, text: "Membangun kepedulian sosial" },
  { icon: ShieldCheck, text: "Menciptakan lingkungan pemuda yang positif" },
  { icon: Target, text: "Memakmurkan masjid melalui kegiatan inovatif" },
];

export default function About() {
  const [ref, inView] = useReveal(0.2);

  return (
    <div className="pt-28 md:pt-36">
      {/* Page header */}
      <section className="container-app pb-16 text-center">
        <span className="eyebrow justify-center mb-3">
          <span className="w-6 h-px bg-gold" /> Tentang Kami
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-primary dark:text-white mb-5">
          Mengenal Lebih Dekat REMAS
        </h1>
        <p className="text-ink/65 dark:text-white/65 max-w-2xl mx-auto leading-relaxed">
          Organisasi kepemudaan yang menjadi wadah bagi para remaja untuk belajar, berkarya,
          bersosialisasi, dan berkontribusi bagi masjid serta masyarakat sekitar.
        </p>
      </section>

      {/* Siapa Kami */}
      <section className="container-app grid lg:grid-cols-2 gap-14 items-center pb-20">
        <div className="rounded-3xl overflow-hidden shadow-soft aspect-[4/3]">
          <img
            src="https://images.unsplash.com/photo-1564769662446-3d70535a0d5b?w=900&q=80"
            alt="Anggota REMAS berkumpul"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-4">Siapa Kami</h2>
          <p className="text-ink/70 dark:text-white/70 leading-relaxed mb-4">
            REMAS adalah organisasi kepemudaan yang menjadi wadah bagi para remaja untuk belajar,
            berkarya, bersosialisasi, dan berkontribusi dalam kegiatan masjid serta masyarakat.
          </p>
          <p className="text-ink/70 dark:text-white/70 leading-relaxed">
            Berdiri sejak 2021, REMAS terus tumbuh menjadi rumah kedua bagi remaja di sekitar Masjid
            Al-Ikhlas untuk mengasah potensi diri sekaligus memperkuat nilai-nilai keislaman dalam
            kehidupan sehari-hari.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-py bg-white dark:bg-darkbg-card">
        <div className="container-app">
          <SectionTitle eyebrow="Visi & Misi" title="Arah Perjalanan Kami" />
          <div className="grid lg:grid-cols-2 gap-6">
            <Card icon={Eye} title="Visi">
              Menjadi wadah generasi muda yang berakhlak, aktif, kreatif, dan bermanfaat bagi
              masyarakat.
            </Card>
            <div className="card-surface p-7">
              <div className="w-12 h-12 rounded-xl bg-brand-gradient flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-xl font-bold text-primary dark:text-white mb-4">Misi</h3>
              <ul ref={ref} className="space-y-3">
                {missions.map((m, i) => (
                  <li
                    key={m.text}
                    className={`reveal ${inView ? "in-view" : ""} flex items-start gap-3 text-sm text-ink/70 dark:text-white/70`}
                    style={{ animationDelay: `${i * 90}ms` }}
                  >
                    <m.icon className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                    {m.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
