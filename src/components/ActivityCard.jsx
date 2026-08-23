import * as Icons from "lucide-react";
import { CalendarDays, MapPin } from "lucide-react";

const statusStyle = {
  "Akan Datang": "bg-gold/10 text-gold-dark dark:text-gold",
  "Rutin": "bg-emerald/10 text-emerald",
  "Selesai": "bg-ink/10 text-ink/60 dark:bg-white/10 dark:text-white/60",
};

export default function ActivityCard({ name, description, date, location, status, icon }) {
  const Icon = Icons[icon] || Icons.CalendarCheck;

  return (
    <div className="card-surface p-6 group hover:-translate-y-1 hover:shadow-gold">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-brand-gradient flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
          <Icon className="w-6 h-6 text-gold" />
        </div>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusStyle[status] || statusStyle["Rutin"]}`}>
          {status}
        </span>
      </div>
      <h3 className="text-lg font-bold text-primary dark:text-white mb-2">{name}</h3>
      <p className="text-sm text-ink/70 dark:text-white/70 leading-relaxed mb-4">{description}</p>
      <div className="space-y-1.5 pt-4 border-t border-primary/[0.07] dark:border-white/[0.07]">
        <div className="flex items-center gap-2 text-xs text-ink/60 dark:text-white/60">
          <CalendarDays className="w-3.5 h-3.5 text-gold" />
          {date}
        </div>
        <div className="flex items-center gap-2 text-xs text-ink/60 dark:text-white/60">
          <MapPin className="w-3.5 h-3.5 text-gold" />
          {location}
        </div>
      </div>
    </div>
  );
}
