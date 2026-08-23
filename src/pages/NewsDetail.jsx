import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { news } from "../data/news";
import NewsCard from "../components/NewsCard";

export default function NewsDetail() {
  const { id } = useParams();
  const article = news.find((n) => String(n.id) === id);

  if (!article) {
    return (
      <div className="pt-40 pb-24 text-center container-app">
        <h1 className="text-2xl font-bold text-primary dark:text-white mb-4">
          Berita Tidak Ditemukan
        </h1>
        <Link to="/berita" className="btn-outline inline-flex">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Berita
        </Link>
      </div>
    );
  }

  const related = news.filter((n) => n.id !== article.id).slice(0, 3);

  return (
    <article className="pt-28 md:pt-36 pb-20">
      <div className="container-app max-w-3xl">
        <Link
          to="/berita"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gold-dark dark:text-gold mb-8 hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Berita
        </Link>

        <span className="eyebrow mb-4">
          <span className="w-6 h-px bg-gold" /> {article.category}
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-primary dark:text-white leading-tight mb-4">
          {article.title}
        </h1>
        <div className="flex items-center gap-2 text-sm text-ink/50 dark:text-white/50 mb-8">
          <CalendarDays className="w-4 h-4 text-gold" />
          {article.date}
        </div>

        <div className="rounded-2xl overflow-hidden shadow-soft aspect-[16/9] mb-10">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        </div>

        <p className="text-ink/75 dark:text-white/75 leading-loose text-[15px]">
          {article.content}
        </p>
      </div>

      {related.length > 0 && (
        <div className="container-app mt-20">
          <h2 className="text-2xl font-bold text-primary dark:text-white mb-8">Berita Lainnya</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((n) => (
              <NewsCard key={n.id} {...n} />
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
