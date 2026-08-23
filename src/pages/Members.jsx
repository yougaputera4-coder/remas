import { members } from "../data/members";
import MemberCard from "../components/MemberCard";

const leadership = members.filter((m) => m.division === "Pimpinan");
const coreTeam = members.filter((m) => ["Kesekretariatan", "Keuangan"].includes(m.division));
const divisions = members.filter((m) => !["Pimpinan", "Kesekretariatan", "Keuangan"].includes(m.division));

export default function Members() {
  return (
    <div className="pt-28 md:pt-36 pb-20">
      <section className="container-app text-center mb-16">
        <span className="eyebrow justify-center mb-3">
          <span className="w-6 h-px bg-gold" /> Struktur Organisasi
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-primary dark:text-white mb-5">
          Pengurus REMAS
        </h1>
        <p className="text-ink/65 dark:text-white/65 max-w-2xl mx-auto leading-relaxed">
          Kenali para pengurus yang bergerak di balik layar untuk menjalankan setiap program dan
          kegiatan REMAS.
        </p>
      </section>

      <section className="container-app mb-16">
        <h2 className="text-center text-sm font-heading font-semibold tracking-[0.2em] uppercase text-gold-dark dark:text-gold mb-8">
          Pimpinan
        </h2>
        <div className="grid sm:grid-cols-2 max-w-2xl mx-auto gap-6">
          {leadership.map((m) => (
            <MemberCard key={m.id} {...m} />
          ))}
        </div>
      </section>

      <section className="container-app mb-16">
        <h2 className="text-center text-sm font-heading font-semibold tracking-[0.2em] uppercase text-gold-dark dark:text-gold mb-8">
          Sekretaris & Bendahara
        </h2>
        <div className="grid sm:grid-cols-2 max-w-2xl mx-auto gap-6">
          {coreTeam.map((m) => (
            <MemberCard key={m.id} {...m} />
          ))}
        </div>
      </section>

      <section className="container-app">
        <h2 className="text-center text-sm font-heading font-semibold tracking-[0.2em] uppercase text-gold-dark dark:text-gold mb-8">
          Koordinator Divisi
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {divisions.map((m) => (
            <MemberCard key={m.id} {...m} />
          ))}
        </div>
      </section>
    </div>
  );
}
