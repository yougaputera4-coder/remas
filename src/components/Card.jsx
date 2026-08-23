export default function Card({ icon: Icon, title, children, className = "" }) {
  return (
    <div className={`card-surface p-7 hover:-translate-y-1 hover:shadow-gold ${className}`}>
      {Icon && (
        <div className="w-12 h-12 rounded-xl bg-brand-gradient flex items-center justify-center mb-5">
          <Icon className="w-6 h-6 text-gold" />
        </div>
      )}
      {title && <h3 className="text-xl font-bold text-primary dark:text-white mb-3">{title}</h3>}
      <div className="text-sm text-ink/70 dark:text-white/70 leading-relaxed">{children}</div>
    </div>
  );
}
