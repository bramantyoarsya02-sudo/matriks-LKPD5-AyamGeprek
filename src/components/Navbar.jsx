import React, { useState } from 'react';
import {
  Flame,
  Plus,
  Download,
  RotateCcw,
  Printer,
  Menu,
  X,
} from 'lucide-react';
import { LKPD_META } from '../data/lkpdData';

const NAV_ITEMS = [
  { id: 'ringkasan', label: 'Ringkasan' },
  { id: 'scamper', label: 'SCAMPER (10)' },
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
  const [mobileOpen, setMobileOpen] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E5DDD0] bg-[#FAF6F0]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#ringkasan"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D94826] text-white shadow-sm transition-transform group-hover:scale-105">
            <Flame className="h-5 w-5" strokeWidth={2.2} />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold tracking-tight text-[#1C1917]">
                {LKPD_META.namaAplikasi}
              </span>
              <span className="rounded-md border border-[#E5DDD0] bg-[#F4EDE2] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#78716C]">
                {LKPD_META.kelas}
              </span>
            </div>
            <p className="hidden text-[11px] text-[#78716C] sm:block">
              Matriks Ideasi USP · Ayam Geprek
            </p>
          </div>
        </a>

        {/* Center Horizontal Section Dock (Desktop) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 rounded-full border border-[#E5DDD0] bg-white/80 p-1 shadow-xs xl:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const label =
              item.id === 'tabel' ? `Tabel Skor (${totalIdeas})` : item.label;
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
        <div className="flex items-center gap-2">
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
              <span>Reset LKPD</span>
            </button>
          )}

          <button
            type="button"
            onClick={onAddIdea}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#D94826] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#BE3B1C] active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" />
            <span>Ide Baru</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DFD5C6] bg-white text-[#44403C] xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5DDD0] bg-[#FAF6F0] px-4 py-3 xl:hidden">
          <div className="flex flex-wrap gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-[#1C1917] text-[#FAF6F0]'
                      : 'border border-[#E5DDD0] bg-white text-[#57534E]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-2 border-t border-[#E5DDD0] pt-3 sm:hidden">
            <button
              type="button"
              onClick={() => {
                onExportCSV();
                setMobileOpen(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD5C6] bg-white px-3 py-1.5 text-xs font-semibold text-[#44403C]"
            >
              <Download className="h-3.5 w-3.5" />
              Ekspor CSV
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD5C6] bg-white px-3 py-1.5 text-xs font-semibold text-[#44403C]"
            >
              <Printer className="h-3.5 w-3.5" />
              Cetak PDF
            </button>
            {isModified && (
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setMobileOpen(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#FBCFC2] bg-[#FEF2EE] px-3 py-1.5 text-xs font-semibold text-[#B93815]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset LKPD
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
