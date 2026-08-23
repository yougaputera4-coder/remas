import { useEffect } from "react";
import { X } from "lucide-react";
import { createPortal } from "react-dom";

export default function Modal({ open, onClose, title, children, maxWidth = "max-w-lg" }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="absolute inset-0 bg-primary-dark/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`relative w-full ${maxWidth} max-h-[88vh] overflow-y-auto card-surface p-6 md:p-8 animate-scaleIn`}
      >
        <div className="flex items-start justify-between mb-5 gap-4">
          {title && (
            <h3 className="text-xl font-bold text-primary dark:text-white">{title}</h3>
          )}
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="ml-auto flex-shrink-0 rounded-full p-2 text-ink/50 hover:text-gold hover:bg-gold/10 transition-colors dark:text-white/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body
  );
}
