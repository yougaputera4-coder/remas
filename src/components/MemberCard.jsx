import { Instagram, MessageCircle } from "lucide-react";

export default function MemberCard({ name, role, bio, photo, instagram, whatsapp }) {
  return (
    <div className="card-surface overflow-hidden group hover:-translate-y-1 hover:shadow-gold text-center">
      <div className="relative overflow-hidden aspect-square">
        <img
          src={photo}
          alt={`Foto ${name}`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-5">
        <h3 className="font-bold text-primary dark:text-white">{name}</h3>
        <p className="text-xs font-semibold text-gold-dark dark:text-gold mt-1 mb-3">{role}</p>
        <p className="text-xs text-ink/60 dark:text-white/60 leading-relaxed mb-4 line-clamp-3">{bio}</p>
        <div className="flex items-center justify-center gap-2">
          <a
            href={instagram}
            target="_blank"
            rel="noreferrer"
            aria-label={`Instagram ${name}`}
            className="w-8 h-8 rounded-full bg-primary/5 dark:bg-white/10 flex items-center justify-center text-primary dark:text-white hover:bg-gold hover:text-primary-dark transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label={`WhatsApp ${name}`}
            className="w-8 h-8 rounded-full bg-primary/5 dark:bg-white/10 flex items-center justify-center text-primary dark:text-white hover:bg-gold hover:text-primary-dark transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
