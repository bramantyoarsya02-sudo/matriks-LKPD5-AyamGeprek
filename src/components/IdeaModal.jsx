import React, { useEffect, useState } from 'react';
import { X, Star } from 'lucide-react';
import {
  QUADRANTS,
  SCAMPER_TECHNIQUES,
  computeQuadrant,
} from '../data/lkpdData';

const EMPTY_FORM = {
  title: '',
  scamper: 'S',
  feasibility: 4,
  impact: 4,
  description: '',
  penjualBenefit: '',
  pembeliBenefit: '',
  isTop3: false,
};

export default function IdeaModal({ isOpen, initialIdea, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (isOpen) {
      if (initialIdea) {
        setForm({
          title: initialIdea.title || '',
          scamper: initialIdea.scamper || 'S',
          feasibility: initialIdea.feasibility || 4,
          impact: initialIdea.impact || 4,
          description: initialIdea.description || '',
          penjualBenefit: initialIdea.penjualBenefit || '',
          pembeliBenefit: initialIdea.pembeliBenefit || '',
          isTop3: Boolean(initialIdea.isTop3),
        });
      } else {
        setForm(EMPTY_FORM);
      }
    }
  }, [isOpen, initialIdea]);

  if (!isOpen) return null;

  const qId = computeQuadrant(form.feasibility, form.impact);
  const q = QUADRANTS[qId];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSave({
      ...form,
      title: form.title.trim(),
      description:
        form.description.trim() ||
        'Solusi fitur digital untuk mempermudah pemesanan ayam geprek.',
      penjualBenefit:
        form.penjualBenefit.trim() || 'Membantu pengelolaan pesanan lebih cepat.',
      pembeliBenefit:
        form.pembeliBenefit.trim() ||
        'Membantu Ibnu mengecek stok dan memesan lebih awal.',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1C1917]/55 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="idea-modal-title"
    >
      <div className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-[#DFD5C6] bg-[#FAF6F0] p-5 shadow-2xl sm:rounded-3xl sm:p-6">
        <div className="flex items-center justify-between gap-2 border-b border-[#E5DDD0] pb-4">
          <div>
            <p className="font-mono text-[10px] font-bold tracking-wider text-[#D94826] uppercase">
              {initialIdea ? `Edit Ide #${initialIdea.no}` : 'Simulasi Ide Matriks'}
            </p>
            <h3
              id="idea-modal-title"
              className="font-display text-xl font-extrabold text-[#1C1917]"
            >
              {initialIdea ? 'Perbarui Detail Ide' : 'Tambah Ide Baru ke Matriks'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#DFD5C6] bg-white text-[#57534E] transition hover:bg-[#F4EDE2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {/* Title & SCAMPER */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold text-[#1C1917]">
                Nama / Ide Singkat *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Contoh: Estimasi waktu goreng otomatis"
                className="w-full rounded-xl border border-[#DFD5C6] bg-white px-3.5 py-2.5 text-xs text-[#1C1917] focus:border-[#D94826] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#1C1917]">
                Teknik SCAMPER
              </label>
              <select
                value={form.scamper}
                onChange={(e) => setForm({ ...form, scamper: e.target.value })}
                className="w-full rounded-xl border border-[#DFD5C6] bg-white px-3 py-2.5 text-xs font-semibold text-[#1C1917] focus:border-[#D94826] focus:outline-none"
              >
                {Object.values(SCAMPER_TECHNIQUES).map((t) => (
                  <option key={t.code} value={t.code}>
                    {t.code} — {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Live Score Picker + Quadrant Preview */}
          <div className="rounded-2xl border border-[#E5DDD0] bg-white p-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="font-bold text-[#1C1917]">Feasibility</span>
                  <span className="font-mono font-bold text-[#D94826]">
                    {form.feasibility}/5
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={`mf-${n}`}
                      type="button"
                      onClick={() => setForm({ ...form, feasibility: n })}
                      className={`rounded-lg py-1.5 font-mono text-xs font-bold transition ${
                        form.feasibility === n
                          ? 'bg-[#D94826] text-white'
                          : 'border border-[#E5DDD0] bg-[#FAF6F0] text-[#57534E]'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="font-bold text-[#1C1917]">Impact</span>
                  <span className="font-mono font-bold text-[#15803D]">
                    {form.impact}/5
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={`mi-${n}`}
                      type="button"
                      onClick={() => setForm({ ...form, impact: n })}
                      className={`rounded-lg py-1.5 font-mono text-xs font-bold transition ${
                        form.impact === n
                          ? 'bg-[#15803D] text-white'
                          : 'border border-[#E5DDD0] bg-[#FAF6F0] text-[#57534E]'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFE7DB] pt-3">
              <span className="font-mono text-xs text-[#57534E]">
                Total Skor:{' '}
                <strong className="text-[#1C1917]">
                  {form.feasibility + form.impact} / 10
                </strong>
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold ${q.badgeClass}`}
              >
                {q.code} · {q.name}
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="mb-1 block text-xs font-bold text-[#1C1917]">
              Deskripsi Ide / Fitur Digital (USP)
            </label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Jelaskan cara kerja singkat fitur ini..."
              className="w-full rounded-xl border border-[#DFD5C6] bg-white px-3.5 py-2 text-xs text-[#1C1917] focus:border-[#D94826] focus:outline-none"
            />
          </div>

          {/* Penjual & Pembeli */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#1C1917]">
                Manfaat untuk Penjual
              </label>
              <input
                type="text"
                value={form.penjualBenefit}
                onChange={(e) =>
                  setForm({ ...form, penjualBenefit: e.target.value })
                }
                placeholder="Contoh: Dapur lebih teratur"
                className="w-full rounded-xl border border-[#DFD5C6] bg-white px-3 py-2 text-xs text-[#1C1917] focus:border-[#D94826] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#1C1917]">
                Manfaat untuk Pembeli (Ibnu)
              </label>
              <input
                type="text"
                value={form.pembeliBenefit}
                onChange={(e) =>
                  setForm({ ...form, pembeliBenefit: e.target.value })
                }
                placeholder="Contoh: Tidak kehabisan stok"
                className="w-full rounded-xl border border-[#DFD5C6] bg-white px-3 py-2 text-xs text-[#1C1917] focus:border-[#D94826] focus:outline-none"
              />
            </div>
          </div>

          {/* Top 3 Checkbox */}
          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#E5DDD0] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#1C1917]">
            <input
              type="checkbox"
              checked={form.isTop3}
              onChange={(e) => setForm({ ...form, isTop3: e.target.checked })}
              className="h-4 w-4 rounded accent-[#D94826]"
            />
            <Star className="h-3.5 w-3.5 fill-current text-[#D97706]" />
            <span>Masukkan ke daftar Konsep Fitur Terpilih (Tahap 3)</span>
          </label>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#DFD5C6] bg-white px-4 py-2 text-xs font-bold text-[#57534E] transition hover:bg-[#F4EDE2]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#D94826] px-5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#BE3B1C]"
            >
              {initialIdea ? 'Simpan Perubahan' : 'Tambahkan Ide'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
