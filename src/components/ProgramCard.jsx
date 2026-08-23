import * as Icons from "lucide-react";

export default function ProgramCard({ name, description, category, frequency, icon }) {
  const Icon = Icons[icon] || Icons.Star;

  return (
    <div className="card-surface p-6 flex flex-col h-full hover:-translate-y-1 hover:shadow-gold group">
      <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
        <Icon className="w-6 h-6 text-gold-dark dark:text-gold group-hover:text-gold transition-colors" />
      </div>
      <span className="eyebrow mb-2 text-[10px]">{category}</span>
      <h3 className="text-lg font-bold text-primary dark:text-white mb-2">{name}</h3>
      <p className="text-sm text-ink/70 dark:text-white/70 leading-relaxed mb-4 flex-grow">{description}</p>
      <span className="text-xs font-semibold text-emerald dark:text-gold-light">{frequency}</span>
    </div>
  );
}
