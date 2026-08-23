import { Clock, MapPin } from "lucide-react";

const statusStyle = {
  "Akan Datang": "bg-gold/15 text-gold-dark dark:text-gold",
  "Sedang Berlangsung": "bg-emerald/15 text-emerald animate-pulse",
  "Selesai": "bg-ink/10 text-ink/50 dark:bg-white/10 dark:text-white/50",
};

export default function EventCard({ name, date, time, location, status }) {
  const day = date.split(" ")[0];
  const month = date.split(" ")[1];

  return (
    <div className="card-surface p-5 flex items-center gap-4 hover:-translate-y-1 hover:shadow-gold">
      <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-brand-gradient flex flex-col items-center justify-center text-white">
        <span className="text-xl font-bold leading-none">{day}</span>
        <span className="text-[10px] uppercase tracking-wide text-gold">{month?.slice(0, 3)}</span>
      </div>
      <div className="flex-grow min-w-0">
        <h4 className="font-bold text-primary dark:text-white truncate">{name}</h4>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-ink/60 dark:text-white/60">
          <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-gold" />{time}</span>
          <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-gold" />{location}</span>
        </div>
      </div>
      <span className={`flex-shrink-0 text-[11px] font-semibold px-3 py-1 rounded-full whitespace-nowrap ${statusStyle[status]}`}>
        {status}
      </span>
    </div>
  );
}
