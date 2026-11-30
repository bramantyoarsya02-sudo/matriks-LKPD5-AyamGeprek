import React, { useState } from 'react';
import {
  Flame,
  Plus,
  Download,
  RotateCcw,
  Printer,
  MoreHorizontal,
  X,
} from 'lucide-react';
import { LKPD_META } from '../data/lkpdData';

const NAV_ITEMS = [
  { id: 'ringkasan', label: 'Ringkasan' },
  { id: 'scamper', label: 'SCAMPER' },
  { id: 'matriks', label: 'Matriks 2D' },
  { id: 'tabel', label: 'Tabel Skor' },
  { id: 'konsep', label: '3 Konsep' },
  { id: 'refleksi', label: 'Refleksi' },
];

export default function Navbar({
  activeSection,
  totalIdeas,
  isModified,
  onAddIdea,
  onExportCSV,
  onReset,
}) {
  const [actionsOpen, setActionsOpen] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E5DDD0] bg-[#FAF6F0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#ringkasan"
          className="group flex min-w-0 items-center gap-2 focus:outline-none sm:gap-2.5"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#D94826] text-white shadow-xs transition-transform group-hover:scale-105 sm:h-9 sm:w-9">
            <Flame className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.2} />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-display truncate text-base font-bold tracking-tight text-[#1C1917] sm:text-lg">
                {LKPD_META.namaAplikasi}
              </span>
              <span className="shrink-0 rounded-md border border-[#E5DDD0] bg-[#F4EDE2] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#78716C]">
                {LKPD_META.kelas}
              </span>
            </div>
            <p className="hidden text-[11px] text-[#78716C] sm:block">
              Matriks Ideasi USP · Ayam Geprek
            </p>
          </div>
        </a>

        {/* Center Horizontal Section Dock (Desktop XL) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 rounded-full border border-[#E5DDD0] bg-white/85 p-1 shadow-xs xl:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const label =
              item.id === 'tabel'
                ? `Tabel Skor (${totalIdeas})`
                : item.id === 'scamper'
                  ? 'SCAMPER (10)'
                  : item.label;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[#1C1917] text-[#FAF6F0] shadow-xs'
                    : 'text-[#57534E] hover:bg-[#F4EDE2] hover:text-[#1C1917]'
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onExportCSV}
            title="Unduh tabel matriks dalam format CSV"
            className="hidden items-center gap-1.5 rounded-xl border border-[#DFD5C6] bg-white px-3 py-2 text-xs font-semibold text-[#44403C] transition hover:border-[#C9B9A3] hover:bg-[#F4EDE2] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>CSV</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            title="Cetak atau simpan sebagai PDF"
            className="hidden items-center gap-1.5 rounded-xl border border-[#DFD5C6] bg-white px-3 py-2 text-xs font-semibold text-[#44403C] transition hover:border-[#C9B9A3] hover:bg-[#F4EDE2] md:inline-flex"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Cetak</span>
          </button>

          {isModified && (
            <button
              type="button"
              onClick={onReset}
              title="Kembalikan data ke versi asli LKPD"
              className="hidden items-center gap-1.5 rounded-xl border border-[#FBCFC2] bg-[#FEF2EE] px-3 py-2 text-xs font-semibold text-[#B93815] transition hover:bg-[#FDE4DC] sm:inline-flex"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={onAddIdea}
            className="inline-flex items-center gap-1 rounded-xl bg-[#D94826] px-3 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#BE3B1C] active:scale-[0.98] sm:gap-1.5 sm:px-3.5"
          >
            <Plus className="h-4 w-4" />
            <span>Ide Baru</span>
          </button>

          {/* Compact Utilities Toggle on Mobile/Small Tablet */}
          <button
            type="button"
            onClick={() => setActionsOpen((v) => !v)}
            aria-label="Menu utilitas"
            className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-[#DFD5C6] bg-white text-[#44403C] md:hidden"
          >
            {actionsOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <MoreHorizontal className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Smooth 1-Tap Horizontal Section Strip for Mobile & Tablet (< xl) */}
      <div className="border-t border-[#ECE4D8] bg-[#FAF6F0]/80 xl:hidden">
        <nav
          aria-label="Navigasi cepat bagian"
          className="no-scrollbar mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-3.5 py-2 sm:px-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                  isActive
                    ? 'bg-[#1C1917] text-[#FAF6F0] shadow-xs'
                    : 'border border-[#E5DDD0] bg-white text-[#57534E] active:bg-[#F4EDE2]'
                }`}
              >
                {item.id === 'tabel' ? `${item.label} (${totalIdeas})` : item.label}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Mobile Extra Actions Bar (CSV / Print / Reset) */}
      {actionsOpen && (
        <div className="border-t border-[#E5DDD0] bg-white px-3.5 py-2.5 md:hidden">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onExportCSV();
                setActionsOpen(false);
              }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#DFD5C6] bg-[#FAF6F0] px-3 py-2 text-xs font-semibold text-[#44403C]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Ekspor CSV</span>
            </button>
            <button
              type="button"
              onClick={() => {
                handlePrint();
                setActionsOpen(false);
              }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#DFD5C6] bg-[#FAF6F0] px-3 py-2 text-xs font-semibold text-[#44403C]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Cetak PDF</span>
            </button>
            {isModified && (
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setActionsOpen(false);
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#FBCFC2] bg-[#FEF2EE] px-3 py-2 text-xs font-semibold text-[#B93815]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset ke Data Asli LKPD</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
