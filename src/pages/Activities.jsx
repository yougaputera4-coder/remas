import { useMemo, useState } from "react";
import { activities, activityCategories } from "../data/activities";
import ActivityCard from "../components/ActivityCard";

export default function Activities() {
  const [category, setCategory] = useState("Semua");

  const filtered = useMemo(() => {
    if (category === "Semua") return activities;
    return activities.filter((a) => a.category === category);
  }, [category]);

  return (
    <div className="pt-28 md:pt-36 pb-20">
      <section className="container-app text-center mb-12">
        <span className="eyebrow justify-center mb-3">
          <span className="w-6 h-px bg-gold" /> Kegiatan
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-primary dark:text-white mb-5">
          Kegiatan REMAS
        </h1>
        <p className="text-ink/65 dark:text-white/65 max-w-2xl mx-auto leading-relaxed">
          Beragam kegiatan rutin dan insidental yang dirancang untuk membina remaja secara
          menyeluruh — spiritual, sosial, dan intelektual.
        </p>
      </section>

      <section className="container-app">
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10" role="group" aria-label="Filter kategori kegiatan">
          {activityCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                category === cat
                  ? "bg-primary text-white shadow-gold"
                  : "bg-white dark:bg-darkbg-card text-ink/60 dark:text-white/60 border border-primary/10 dark:border-white/10 hover:border-gold hover:text-gold-dark dark:hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-ink/50 dark:text-white/50 py-16">
            Belum ada kegiatan pada kategori ini.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((a) => (
              <ActivityCard key={a.id} {...a} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
