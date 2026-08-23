import { Expand } from "lucide-react";

export default function GalleryCard({ item, onOpen }) {
  return (
    <button
      onClick={() => onOpen(item)}
      className="relative group overflow-hidden rounded-2xl aspect-square w-full text-left focus-visible:outline-gold"
      aria-label={`Buka foto ${item.title}`}
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <span className="inline-flex items-center gap-1.5 text-gold text-xs font-semibold mb-1">
          <Expand className="w-3.5 h-3.5" /> Lihat Foto
        </span>
        <p className="text-white text-sm font-semibold leading-snug">{item.title}</p>
      </div>
    </button>
  );
}
