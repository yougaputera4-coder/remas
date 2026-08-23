import { useState } from "react";
import Modal from "./Modal";
import { useToast } from "../hooks/ToastContext";
import { Send } from "lucide-react";

const initialForm = {
  fullName: "",
  nickname: "",
  age: "",
  gender: "",
  whatsapp: "",
  address: "",
  reason: "",
  division: "",
};

const divisions = ["Dakwah", "Sosial", "Kreatif", "Humas", "Kaderisasi"];

export default function JoinModal({ open, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const { showToast } = useToast();

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const err = {};
    if (!form.fullName.trim()) err.fullName = "Nama lengkap wajib diisi";
    if (!form.nickname.trim()) err.nickname = "Nama panggilan wajib diisi";
    if (!form.age || Number(form.age) < 10 || Number(form.age) > 30)
      err.age = "Umur harus antara 10-30 tahun";
    if (!form.gender) err.gender = "Pilih jenis kelamin";
    if (!/^08[0-9]{8,11}$/.test(form.whatsapp.trim()))
      err.whatsapp = "Nomor WhatsApp tidak valid (contoh: 081234567890)";
    if (!form.address.trim()) err.address = "Alamat wajib diisi";
    if (!form.reason.trim() || form.reason.trim().length < 10)
      err.reason = "Ceritakan alasanmu minimal 10 karakter";
    if (!form.division) err.division = "Pilih divisi yang diminati";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const existing = JSON.parse(localStorage.getItem("remas-members-registration") || "[]");
    const entry = { ...form, id: Date.now(), registeredAt: new Date().toISOString() };
    localStorage.setItem("remas-members-registration", JSON.stringify([...existing, entry]));

    showToast("Pendaftaran berhasil dikirim!");
    setForm(initialForm);
    setErrors({});
    onClose();
  };

  const inputClass = (field) =>
    `w-full rounded-xl border ${
      errors[field] ? "border-red-400" : "border-primary/15 dark:border-white/15"
    } bg-white dark:bg-darkbg px-4 py-3 text-sm text-ink dark:text-white placeholder:text-ink/35 dark:placeholder:text-white/35 focus:border-gold outline-none transition-colors`;

  return (
    <Modal open={open} onClose={onClose} title="Gabung Bersama REMAS" maxWidth="max-w-2xl">
      <form onSubmit={handleSubmit} noValidate className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className="block text-xs font-semibold text-ink/70 dark:text-white/70 mb-1.5">
            Nama Lengkap
          </label>
          <input id="fullName" className={inputClass("fullName")} value={form.fullName} onChange={update("fullName")} placeholder="Nama sesuai KTP/KK" />
          {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="nickname" className="block text-xs font-semibold text-ink/70 dark:text-white/70 mb-1.5">
            Nama Panggilan
          </label>
          <input id="nickname" className={inputClass("nickname")} value={form.nickname} onChange={update("nickname")} placeholder="Panggilan sehari-hari" />
          {errors.nickname && <p className="text-red-500 text-xs mt-1">{errors.nickname}</p>}
        </div>

        <div>
          <label htmlFor="age" className="block text-xs font-semibold text-ink/70 dark:text-white/70 mb-1.5">
            Umur
          </label>
          <input id="age" type="number" className={inputClass("age")} value={form.age} onChange={update("age")} placeholder="Contoh: 17" />
          {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
        </div>

        <div>
          <label htmlFor="gender" className="block text-xs font-semibold text-ink/70 dark:text-white/70 mb-1.5">
            Jenis Kelamin
          </label>
          <select id="gender" className={inputClass("gender")} value={form.gender} onChange={update("gender")}>
            <option value="">Pilih</option>
            <option value="Laki-laki">Laki-laki</option>
            <option value="Perempuan">Perempuan</option>
          </select>
          {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
        </div>

        <div>
          <label htmlFor="whatsapp" className="block text-xs font-semibold text-ink/70 dark:text-white/70 mb-1.5">
            Nomor WhatsApp
          </label>
          <input id="whatsapp" className={inputClass("whatsapp")} value={form.whatsapp} onChange={update("whatsapp")} placeholder="081234567890" />
          {errors.whatsapp && <p className="text-red-500 text-xs mt-1">{errors.whatsapp}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="address" className="block text-xs font-semibold text-ink/70 dark:text-white/70 mb-1.5">
            Alamat
          </label>
          <input id="address" className={inputClass("address")} value={form.address} onChange={update("address")} placeholder="Alamat domisili" />
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="division" className="block text-xs font-semibold text-ink/70 dark:text-white/70 mb-1.5">
            Divisi yang Diminati
          </label>
          <select id="division" className={inputClass("division")} value={form.division} onChange={update("division")}>
            <option value="">Pilih divisi</option>
            {divisions.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          {errors.division && <p className="text-red-500 text-xs mt-1">{errors.division}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="reason" className="block text-xs font-semibold text-ink/70 dark:text-white/70 mb-1.5">
            Alasan Bergabung
          </label>
          <textarea id="reason" rows={3} className={inputClass("reason")} value={form.reason} onChange={update("reason")} placeholder="Ceritakan motivasimu bergabung dengan REMAS" />
          {errors.reason && <p className="text-red-500 text-xs mt-1">{errors.reason}</p>}
        </div>

        <div className="sm:col-span-2 flex justify-end pt-2">
          <button type="submit" className="btn-primary">
            Kirim Pendaftaran <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </Modal>
  );
}
