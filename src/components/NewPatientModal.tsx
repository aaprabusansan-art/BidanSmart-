import React, { useState } from 'react';
import { UserPlus, X, Sparkles } from 'lucide-react';
import { Patient } from '../types';

interface NewPatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPatient: (patient: Patient) => void;
}

export const NewPatientModal: React.FC<NewPatientModalProps> = ({
  isOpen,
  onClose,
  onAddPatient,
}) => {
  const [form, setForm] = useState({
    name: 'Ibu Ani Wijaya',
    nik: '3273015509930005',
    age: 26,
    husbandName: 'Bp. Budi Wijaya',
    phone: '0813-4567-8901',
    address: 'Jl. Pemuda No. 45, Bandung',
    bloodType: 'O+' as const,
    gravida: 2,
    partus: 1,
    abortus: 0,
    hpht: '2025-11-15',
    status: 'Hamil (ANC)' as const,
    riskCategory: 'Rendah' as const,
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Calculate HPL from HPHT (Negele's Rule: HPHT + 7 days - 3 months + 1 year)
    let hplStr = '2026-08-22';
    if (form.hpht) {
      const d = new Date(form.hpht);
      d.setDate(d.getDate() + 280); // ~40 weeks
      hplStr = d.toISOString().split('T')[0];
    }

    const newPatient: Patient = {
      id: `PAT-${Date.now()}`,
      rmNumber: `RM-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      name: form.name,
      nik: form.nik,
      age: Number(form.age),
      husbandName: form.husbandName,
      phone: form.phone,
      address: form.address,
      bloodType: form.bloodType,
      gpa: {
        gravida: Number(form.gravida),
        partus: Number(form.partus),
        abortus: Number(form.abortus),
      },
      hpht: form.hpht,
      hpl: hplStr,
      gestationalWeeks: 34,
      status: form.status,
      riskCategory: form.riskCategory,
      ksprScore: form.riskCategory === 'Sangat Tinggi' ? 12 : form.riskCategory === 'Tinggi' ? 6 : 2,
      registrationDate: new Date().toISOString().split('T')[0],
    };

    onAddPatient(newPatient);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-rose-100 overflow-hidden my-8 animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-600 to-rose-700 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-rose-200" />
            <div>
              <h3 className="font-bold text-base font-serif">Registrasi Pasien Kebidanan Baru</h3>
              <p className="text-xs text-rose-100">Otomatisasi Hitung HPL & Nomor Rekam Medis (RM)</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Nama Ibu Hamil / Pasien</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full p-2 border border-slate-300 rounded-lg focus:border-rose-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">NIK Pasien (KTP)</label>
              <input
                type="text"
                value={form.nik}
                onChange={(e) => setForm({ ...form, nik: e.target.value })}
                className="w-full p-2 border border-slate-300 rounded-lg font-mono focus:border-rose-500 outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Usia (Tahun)</label>
              <input
                type="number"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                className="w-full p-2 border border-slate-300 rounded-lg"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Golongan Darah</label>
              <select
                value={form.bloodType}
                onChange={(e) => setForm({ ...form, bloodType: e.target.value as any })}
                className="w-full p-2 border border-slate-300 rounded-lg"
              >
                <option value="A+">A+</option>
                <option value="B+">B+</option>
                <option value="AB+">AB+</option>
                <option value="O+">O+</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Kategori Risiko (KSPR)</label>
              <select
                value={form.riskCategory}
                onChange={(e) => setForm({ ...form, riskCategory: e.target.value as any })}
                className="w-full p-2 border border-slate-300 rounded-lg font-bold text-rose-600"
              >
                <option value="Rendah">Rendah (KRR)</option>
                <option value="Tinggi">Tinggi (KRT)</option>
                <option value="Sangat Tinggi">Sangat Tinggi (KRST)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Gravida (G)</label>
              <input
                type="number"
                min="1"
                value={form.gravida}
                onChange={(e) => setForm({ ...form, gravida: Number(e.target.value) })}
                className="w-full p-2 border border-slate-300 rounded-lg"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Partus (P)</label>
              <input
                type="number"
                min="0"
                value={form.partus}
                onChange={(e) => setForm({ ...form, partus: Number(e.target.value) })}
                className="w-full p-2 border border-slate-300 rounded-lg"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Abortus (A)</label>
              <input
                type="number"
                min="0"
                value={form.abortus}
                onChange={(e) => setForm({ ...form, abortus: Number(e.target.value) })}
                className="w-full p-2 border border-slate-300 rounded-lg"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">HPHT (Hari Pertama Haid Terakhir)</label>
              <input
                type="date"
                value={form.hpht}
                onChange={(e) => setForm({ ...form, hpht: e.target.value })}
                className="w-full p-2 border border-slate-300 rounded-lg"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Nama Suami</label>
              <input
                type="text"
                value={form.husbandName}
                onChange={(e) => setForm({ ...form, husbandName: e.target.value })}
                className="w-full p-2 border border-slate-300 rounded-lg"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">No. HP / WhatsApp</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full p-2 border border-slate-300 rounded-lg font-mono"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Status Kunjungan</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as any })}
                className="w-full p-2 border border-slate-300 rounded-lg"
              >
                <option value="Hamil (ANC)">Hamil (ANC)</option>
                <option value="Persalinan (VK)">Persalinan (VK)</option>
                <option value="Nifas (PNC)">Nifas (PNC)</option>
                <option value="KB">Layanan KB</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Alamat Pasien</label>
            <textarea
              rows={2}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full p-2 border border-slate-300 rounded-lg"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-200 text-slate-700 font-bold rounded-xl"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-md"
            >
              Daftarkan Pasien Baru
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
