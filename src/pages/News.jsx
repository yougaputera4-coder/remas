import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { news } from "../data/news";
import NewsCard from "../components/NewsCard";

export default function News() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return news;
    return news.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q) ||
        n.excerpt.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="pt-28 md:pt-36 pb-20">
      <section className="container-app text-center mb-10">
        <span className="eyebrow justify-center mb-3">
          <span className="w-6 h-px bg-gold" /> Berita
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-primary dark:text-white mb-5">
          Kabar & Informasi REMAS
        </h1>
        <p className="text-ink/65 dark:text-white/65 max-w-2xl mx-auto leading-relaxed">
          Ikuti perkembangan terbaru seputar kegiatan, program, dan cerita dari REMAS.
        </p>
      </section>

      <section className="container-app mb-10">
        <div className="max-w-md mx-auto relative">
          <Search className="w-4.5 h-4.5 text-ink/40 dark:text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari berita..."
            aria-label="Cari berita"
            className="w-full rounded-full border border-primary/15 dark:border-white/15 bg-white dark:bg-darkbg-card pl-11 pr-5 py-3.5 text-sm text-ink dark:text-white placeholder:text-ink/35 dark:placeholder:text-white/35 focus:border-gold outline-none transition-colors"
          />
        </div>
      </section>

      <section className="container-app">
        {filtered.length === 0 ? (
          <p className="text-center text-ink/50 dark:text-white/50 py-16">
            Tidak ada berita yang cocok dengan pencarian "{query}".
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((n) => (
              <NewsCard key={n.id} {...n} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
