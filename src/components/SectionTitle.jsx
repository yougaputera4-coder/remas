import { useReveal } from "../hooks/useReveal";

export default function SectionTitle({ eyebrow, title, description, align = "center" }) {
  const [ref, inView] = useReveal();
  const alignClass = align === "left" ? "text-left items-start" : "text-center items-center mx-auto";

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "in-view" : ""} flex flex-col ${alignClass} max-w-2xl mb-12 md:mb-16`}
    >
      {eyebrow && (
        <span className="eyebrow mb-3">
          <span className="w-6 h-px bg-gold" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-primary dark:text-white leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-ink/70 dark:text-white/70 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
