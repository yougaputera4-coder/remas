import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { gallery, galleryCategories } from "../data/gallery";
import GalleryCard from "../components/GalleryCard";
import Modal from "../components/Modal";

export default function Gallery() {
  const [category, setCategory] = useState("Semua");
  const [activeItem, setActiveItem] = useState(null);

  const filtered = useMemo(() => {
    if (category === "Semua") return gallery;
    return gallery.filter((g) => g.category === category);
  }, [category]);

  const activeIndex = activeItem ? filtered.findIndex((g) => g.id === activeItem.id) : -1;

  const goTo = (dir) => {
    if (activeIndex === -1) return;
    const nextIndex = (activeIndex + dir + filtered.length) % filtered.length;
    setActiveItem(filtered[nextIndex]);
  };

  return (
    <div className="pt-28 md:pt-36 pb-20">
      <section className="container-app text-center mb-12">
        <span className="eyebrow justify-center mb-3">
          <span className="w-6 h-px bg-gold" /> Galeri
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-primary dark:text-white mb-5">
          Momen & Dokumentasi
        </h1>
        <p className="text-ink/65 dark:text-white/65 max-w-2xl mx-auto leading-relaxed">
          Kumpulan foto kegiatan REMAS — dari kajian rutin hingga aksi sosial bersama masyarakat.
        </p>
      </section>

      <section className="container-app">
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10" role="group" aria-label="Filter kategori galeri">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                category === cat
                  ? "bg-primary text-white shadow-gold"
                  : "bg-white dark:bg-darkbg-card text-ink/60 dark:text-white/60 border border-primary/10 dark:border-white/10 hover:border-gold hover:text-gold-dark dark:hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-ink/50 dark:text-white/50 py-16">
            Belum ada foto pada kategori ini.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {filtered.map((item) => (
              <GalleryCard key={item.id} item={item} onOpen={setActiveItem} />
            ))}
          </div>
        )}
      </section>

      <Modal
        open={!!activeItem}
        onClose={() => setActiveItem(null)}
        title={activeItem?.title}
        maxWidth="max-w-3xl"
      >
        {activeItem && (
          <div>
            <div className="relative rounded-xl overflow-hidden aspect-video mb-5 bg-primary/5">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => goTo(-1)}
                aria-label="Foto sebelumnya"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-primary-dark/60 hover:bg-gold hover:text-primary-dark text-white flex items-center justify-center backdrop-blur-sm transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => goTo(1)}
                aria-label="Foto berikutnya"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-primary-dark/60 hover:bg-gold hover:text-primary-dark text-white flex items-center justify-center backdrop-blur-sm transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-ink/70 dark:text-white/70 leading-relaxed mb-3">
              {activeItem.description}
            </p>
            <div className="flex items-center gap-2 text-xs text-ink/50 dark:text-white/50">
              <CalendarDays className="w-3.5 h-3.5 text-gold" />
              {activeItem.date}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
