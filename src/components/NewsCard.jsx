import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays } from "lucide-react";

export default function NewsCard({ id, title, category, date, image, excerpt }) {
  return (
    <article className="card-surface overflow-hidden group hover:-translate-y-1 hover:shadow-gold flex flex-col h-full">
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 bg-primary/90 text-gold text-[11px] font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
          {category}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-1.5 text-xs text-ink/50 dark:text-white/50 mb-2">
          <CalendarDays className="w-3.5 h-3.5" />
          {date}
        </div>
        <h3 className="font-bold text-primary dark:text-white leading-snug mb-2 line-clamp-2">{title}</h3>
        <p className="text-sm text-ink/60 dark:text-white/60 leading-relaxed mb-4 line-clamp-2 flex-grow">
          {excerpt}
        </p>
        <Link
          to={`/berita/${id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark dark:text-gold hover:gap-2.5 transition-all"
        >
          Baca Selengkapnya <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
