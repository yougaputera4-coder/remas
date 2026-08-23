import { useState } from "react";
import { MapPin, Phone, Mail, Instagram, Youtube, Send } from "lucide-react";
import { useToast } from "../hooks/ToastContext";

const initialForm = { name: "", email: "", subject: "", message: "" };

const contactInfo = [
  { icon: MapPin, label: "Alamat", value: "Jl. Masjid Al-Ikhlas No. 10, Pasuruan, Jawa Timur" },
  { icon: Phone, label: "WhatsApp", value: "+62 812-3456-7890", href: "https://wa.me/6281234567890" },
  { icon: Mail, label: "Email", value: "remas.alikhlas@gmail.com", href: "mailto:remas.alikhlas@gmail.com" },
  { icon: Instagram, label: "Instagram", value: "@remas.alikhlas", href: "https://instagram.com" },
  { icon: Youtube, label: "YouTube", value: "REMAS Al-Ikhlas", href: "https://youtube.com" },
];

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const { showToast } = useToast();

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Nama wajib diisi";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      err.email = "Format email tidak valid";
    if (!form.subject.trim()) err.subject = "Subjek wajib diisi";
    if (!form.message.trim() || form.message.trim().length < 10)
      err.message = "Pesan minimal 10 karakter";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    showToast("Pesan berhasil dikirim! Kami akan segera merespons.");
    setForm(initialForm);
    setErrors({});
  };

  const inputClass = (field) =>
    `w-full rounded-xl border ${
      errors[field] ? "border-red-400" : "border-primary/15 dark:border-white/15"
    } bg-white dark:bg-darkbg px-4 py-3 text-sm text-ink dark:text-white placeholder:text-ink/35 dark:placeholder:text-white/35 focus:border-gold outline-none transition-colors`;

  return (
    <div className="pt-28 md:pt-36 pb-20">
      <section className="container-app text-center mb-16">
        <span className="eyebrow justify-center mb-3">
          <span className="w-6 h-px bg-gold" /> Kontak
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-primary dark:text-white mb-5">
          Hubungi Kami
        </h1>
        <p className="text-ink/65 dark:text-white/65 max-w-2xl mx-auto leading-relaxed">
          Ada pertanyaan, saran, atau ingin berkolaborasi? Kami senang mendengar dari kamu.
        </p>
      </section>

      <section className="container-app grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="card-surface p-6 space-y-5">
            {contactInfo.map((c) => (
              <div key={c.label} className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center flex-shrink-0">
                  <c.icon className="w-4.5 h-4.5 text-gold" />
                </span>
                <div>
                  <p className="text-xs text-ink/50 dark:text-white/50 mb-0.5">{c.label}</p>
                  {c.href ? (
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold text-primary dark:text-white hover:text-gold-dark dark:hover:text-gold transition-colors"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-primary dark:text-white">{c.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden aspect-video card-surface flex items-center justify-center relative bg-primary/5 dark:bg-white/5">
            <div className="text-center px-6">
              <MapPin className="w-8 h-8 text-gold mx-auto mb-2" />
              <p className="text-sm text-ink/50 dark:text-white/50">
                Peta lokasi Masjid Al-Ikhlas
              </p>
              <p className="text-xs text-ink/35 dark:text-white/35 mt-1">(Placeholder Google Maps)</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="lg:col-span-3 card-surface p-7 md:p-9 space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-ink/70 dark:text-white/70 mb-1.5">
                Nama
              </label>
              <input id="name" className={inputClass("name")} value={form.name} onChange={update("name")} placeholder="Nama lengkap" />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-ink/70 dark:text-white/70 mb-1.5">
                Email
              </label>
              <input id="email" type="email" className={inputClass("email")} value={form.email} onChange={update("email")} placeholder="nama@email.com" />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block text-xs font-semibold text-ink/70 dark:text-white/70 mb-1.5">
              Subjek
            </label>
            <input id="subject" className={inputClass("subject")} value={form.subject} onChange={update("subject")} placeholder="Perihal pesan kamu" />
            {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-semibold text-ink/70 dark:text-white/70 mb-1.5">
              Pesan
            </label>
            <textarea id="message" rows={5} className={inputClass("message")} value={form.message} onChange={update("message")} placeholder="Tulis pesanmu di sini..." />
            {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
          </div>

          <button type="submit" className="btn-primary w-full sm:w-auto">
            Kirim Pesan <Send className="w-4 h-4" />
          </button>
        </form>
      </section>
    </div>
  );
}
