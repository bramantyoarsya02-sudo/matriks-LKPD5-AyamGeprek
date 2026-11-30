import React, { useState } from 'react';
import { Lightbulb, Store, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { SCAMPER_IDEAS_OPSI1, SCAMPER_TECHNIQUES } from '../data/lkpdData';

const TECHNIQUE_ORDER = ['S', 'C', 'A', 'M', 'P', 'E', 'R'];

export default function ScamperExplorer({ onJumpToMatrixIdea }) {
  const [activeCode, setActiveCode] = useState('ALL');

  const filtered =
    activeCode === 'ALL'
      ? SCAMPER_IDEAS_OPSI1
      : SCAMPER_IDEAS_OPSI1.filter((item) => item.code === activeCode);

  const countByCode = TECHNIQUE_ORDER.reduce((acc, code) => {
    acc[code] = SCAMPER_IDEAS_OPSI1.filter((i) => i.code === code).length;
    return acc;
  }, {});

  return (
    <section
      id="scamper"
      className="scroll-mt-28 border-t border-[#E5DDD0] bg-[#F5EFE6]/60 py-10 sm:py-14 lg:scroll-mt-24 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider text-[#D94826] uppercase">
              <Lightbulb className="h-3.5 w-3.5" />
              <span>Tahap 1 · Opsi 1 Brainstorming LKPD</span>
            </div>
            <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#1C1917] sm:text-3xl">
              Eksplorasi 10 Ide SCAMPER
            </h2>
            <p className="mt-1.5 max-w-2xl text-[13px] text-[#57534E] sm:text-sm">
              Hasil penggalian ide solusi digital agar Ibnu bisa mengecek stok dan
              memesan ayam geprek sebelum datang, dilihat dari sisi{' '}
              <strong className="text-[#1C1917]">Penjual</strong> dan{' '}
              <strong className="text-[#1C1917]">Pembeli</strong>.
            </p>
          </div>

          {/* Interactive SCAMPER Letter Strip (single horizontal swipe row on mobile) */}
          <div className="no-scrollbar -mx-3.5 flex items-center gap-1.5 overflow-x-auto px-3.5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            <button
              type="button"
              onClick={() => setActiveCode('ALL')}
              className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                activeCode === 'ALL'
                  ? 'bg-[#1C1917] text-white shadow-xs'
                  : 'border border-[#E2D8C8] bg-white text-[#57534E] hover:bg-[#FAF6F0]'
              }`}
            >
              Semua ({SCAMPER_IDEAS_OPSI1.length})
            </button>
            {TECHNIQUE_ORDER.map((code) => {
              const tech = SCAMPER_TECHNIQUES[code];
              const active = activeCode === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setActiveCode(code)}
                  title={`${tech.name} (${tech.label})`}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-2.5 py-1.5 font-mono text-xs font-bold transition ${
                    active ? 'shadow-xs ring-2 ring-offset-1' : 'bg-white hover:opacity-90'
                  }`}
                  style={
                    active
                      ? {
                          backgroundColor: tech.color,
                          borderColor: tech.color,
                          color: '#FFFFFF',
                          '--tw-ring-color': tech.border,
                        }
                      : {
                          color: tech.color,
                          borderColor: tech.border,
                          backgroundColor: tech.bg,
                        }
                  }
                >
                  <span>{code}</span>
                  <span className="opacity-75">{countByCode[code]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SCAMPER Cards Grid */}
        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const tech = SCAMPER_TECHNIQUES[item.code];
            return (
              <article
                key={item.id}
                className="warm-card group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#D3C5B0]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-bold"
                      style={{
                        color: tech.color,
                        backgroundColor: tech.bg,
                        borderColor: tech.border,
                      }}
                    >
                      <span>{item.code}</span>
                      <span>·</span>
                      <span className="font-sans">{item.teknik}</span>
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#A8A29E]">
                      #{String(item.no).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-display mt-3.5 text-[16px] leading-snug font-bold text-[#1C1917]">
                    {item.deskripsi}
                  </h3>
                </div>

                {/* Penjual vs Pembeli Split */}
                <div className="mt-4 space-y-2 border-t border-[#EFE7DB] pt-3.5">
                  <div className="flex items-start gap-2 rounded-xl bg-[#FAF6F0] px-3 py-2">
                    <Store className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]" />
                    <div className="text-xs leading-snug">
                      <span className="font-bold text-[#78716C]">Penjual: </span>
                      <span className="text-[#292524]">{item.penjual}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 rounded-xl bg-[#ECFDF3]/70 px-3 py-2">
                    <ShoppingBag className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                    <div className="text-xs leading-snug">
                      <span className="font-bold text-[#15803D]">Pembeli: </span>
                      <span className="text-[#1C1917]">{item.pembeli}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToMatrixIdea(item.terkaitMatriksId)}
                    className="no-print mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#D94826] opacity-85 transition hover:opacity-100"
                  >
                    <span>Lihat posisinya di Matriks 2D</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
