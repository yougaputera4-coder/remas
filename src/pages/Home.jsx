import { Link, useOutletContext } from "react-router-dom";
import { ArrowRight, Compass, HeartHandshake, Sparkles, Target } from "lucide-react";
import Hero from "../components/Hero";
import SectionTitle from "../components/SectionTitle";
import ActivityCard from "../components/ActivityCard";
import ProgramCard from "../components/ProgramCard";
import NewsCard from "../components/NewsCard";
import EventCard from "../components/EventCard";
import { activities } from "../data/activities";
import { programs } from "../data/programs";
import { news } from "../data/news";
import { events } from "../data/events";
import { useReveal } from "../hooks/useReveal";

const pillars = [
  { icon: Compass, title: "Terarah", desc: "Setiap program dirancang dengan tujuan yang jelas untuk perkembangan remaja." },
  { icon: HeartHandshake, title: "Kebersamaan", desc: "Mengutamakan ukhuwah dan kerja sama dalam setiap kegiatan organisasi." },
  { icon: Sparkles, title: "Kreatif", desc: "Membuka ruang bagi remaja untuk berekspresi dan berinovasi secara islami." },
  { icon: Target, title: "Berdampak", desc: "Fokus pada kegiatan yang memberi manfaat nyata bagi umat dan masyarakat." },
];

function Reveal({ children, className = "" }) {
  const [ref, inView] = useReveal();
  return (
    <div ref={ref} className={`reveal ${inView ? "in-view" : ""} ${className}`}>
      {children}
    </div>
  );
}

export default function Home() {
  const { openJoin } = useOutletContext();

  return (
    <>
      <Hero />

      {/* Pillars */}
      <section className="section-py">
        <div className="container-app">
          <SectionTitle
            eyebrow="Nilai Kami"
            title="Fondasi Setiap Langkah REMAS"
            description="Empat nilai yang menjadi pegangan dalam setiap program dan kegiatan yang kami jalankan."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, i) => (
              <Reveal key={p.title} className={`transition-all`} >
                <div style={{ transitionDelay: `${i * 80}ms` }} className="card-surface p-6 text-center hover:-translate-y-1 hover:shadow-gold h-full">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-gradient flex items-center justify-center mb-4">
                    <p.icon className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="font-bold text-primary dark:text-white mb-2">{p.title}</h3>
                  <p className="text-sm text-ink/65 dark:text-white/65 leading-relaxed">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="section-py bg-white dark:bg-darkbg-card">
        <div className="container-app grid lg:grid-cols-2 gap-14 items-center">
          <Reveal className="relative order-2 lg:order-1">
            <div className="rounded-3xl overflow-hidden shadow-soft aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1591825381081-3820c9e40e59?w=900&q=80"
                alt="Kegiatan remaja masjid"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden sm:block bg-gold text-primary-dark rounded-2xl px-6 py-4 shadow-gold">
              <p className="font-heading font-bold text-2xl leading-none">9</p>
              <p className="text-xs mt-1 font-medium">Divisi Aktif</p>
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <span className="eyebrow mb-3">
              <span className="w-6 h-px bg-gold" /> Tentang REMAS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary dark:text-white leading-tight mb-5">
              Wadah Generasi Muda yang Berakhlak dan Bermanfaat
            </h2>
            <p className="text-ink/70 dark:text-white/70 leading-relaxed mb-6">
              REMAS adalah organisasi kepemudaan yang menjadi wadah bagi para remaja untuk belajar,
              berkarya, bersosialisasi, dan berkontribusi dalam kegiatan masjid serta masyarakat.
            </p>
            <Link to="/tentang" className="btn-outline">
              Selengkapnya Tentang Kami <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Activities preview */}
      <section className="section-py">
        <div className="container-app">
          <SectionTitle eyebrow="Kegiatan" title="Kegiatan Rutin & Terdekat" align="left" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.slice(0, 3).map((a) => (
              <ActivityCard key={a.id} {...a} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/kegiatan" className="btn-outline">
              Lihat Semua Kegiatan <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Programs preview */}
      <section className="section-py bg-primary-dark relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern opacity-[0.05] pointer-events-none" />
        <div className="container-app relative">
          <SectionTitle
            eyebrow="Program Unggulan"
            title="Program yang Memakmurkan Masjid"
            description="Rangkaian program berkelanjutan untuk membina dan memberdayakan generasi muda."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.slice(0, 6).map((p) => (
              <div key={p.id} className="[&_.card-surface]:!bg-darkbg-card [&_.card-surface]:!border-white/[0.06]">
                <ProgramCard {...p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agenda */}
      <section className="section-py bg-white dark:bg-darkbg-card">
        <div className="container-app">
          <SectionTitle eyebrow="Agenda" title="Agenda Mendatang" align="left" />
          <div className="grid md:grid-cols-2 gap-5">
            {events.map((e) => (
              <EventCard key={e.id} {...e} />
            ))}
          </div>
        </div>
      </section>

      {/* News preview */}
      <section className="section-py">
        <div className="container-app">
          <SectionTitle eyebrow="Berita" title="Kabar Terbaru REMAS" align="left" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.slice(0, 3).map((n) => (
              <NewsCard key={n.id} {...n} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py">
        <div className="container-app">
          <div className="relative rounded-[2rem] bg-brand-gradient overflow-hidden px-8 py-16 md:py-20 text-center">
            <div className="absolute inset-0 islamic-pattern opacity-[0.07] pointer-events-none" />
            <div className="relative max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Siap Berkarya Bersama Kami?
              </h2>
              <p className="text-white/70 mb-8">
                Jadilah bagian dari generasi muda yang aktif, kreatif, dan bermanfaat untuk umat.
              </p>
              <button onClick={openJoin} className="btn-gold">
                Gabung Bersama Kami <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
