import React, { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Star,
  Pencil,
  Trash2,
  Crosshair,
  Table2,
  ArrowUpDown,
} from 'lucide-react';
import {
  QUADRANTS,
  SCAMPER_TECHNIQUES,
  computeQuadrant,
} from '../data/lkpdData';

export default function ScoringTable({
  ideas,
  selectedId,
  onFocusOnMatrix,
  onEditIdea,
  onDeleteIdea,
  onToggleTop3,
  onAddIdea,
}) {
  const [query, setQuery] = useState('');
  const [quadrantFilter, setQuadrantFilter] = useState('ALL');
  const [scamperFilter, setScamperFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('no'); // 'no' | 'total' | 'impact' | 'feasibility'

  const filteredIdeas = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ideas.filter((idea) => {
      if (
        quadrantFilter !== 'ALL' &&
        computeQuadrant(idea.feasibility, idea.impact) !== quadrantFilter
      ) {
        return false;
      }
      if (scamperFilter !== 'ALL' && idea.scamper !== scamperFilter) {
        return false;
      }
      if (!q) return true;
      return (
        idea.title.toLowerCase().includes(q) ||
        idea.description.toLowerCase().includes(q) ||
        idea.pembeliBenefit.toLowerCase().includes(q) ||
        idea.penjualBenefit.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'total') {
        return b.feasibility + b.impact - (a.feasibility + a.impact) || a.no - b.no;
      }
      if (sortBy === 'impact') {
        return b.impact - a.impact || b.feasibility - a.feasibility;
      }
      if (sortBy === 'feasibility') {
        return b.feasibility - a.feasibility || b.impact - a.impact;
      }
      return a.no - b.no;
    });
  }, [ideas, query, quadrantFilter, scamperFilter, sortBy]);

  const averages = useMemo(() => {
    if (filteredIdeas.length === 0) return { f: '0.0', i: '0.0', t: '0.0' };
    const sumF = filteredIdeas.reduce((s, it) => s + it.feasibility, 0);
    const sumI = filteredIdeas.reduce((s, it) => s + it.impact, 0);
    const len = filteredIdeas.length;
    return {
      f: (sumF / len).toFixed(1),
      i: (sumI / len).toFixed(1),
      t: ((sumF + sumI) / len).toFixed(1),
    };
  }, [filteredIdeas]);

  return (
    <section
      id="tabel"
      className="scroll-mt-28 border-t border-[#E5DDD0] bg-[#F5EFE6]/60 py-10 sm:py-14 lg:scroll-mt-24 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider text-[#B45309] uppercase">
              <Table2 className="h-3.5 w-3.5" />
              <span>Rekapitulasi Skoring LKPD Opsi 2</span>
            </div>
            <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#1C1917] sm:text-3xl">
              Tabel Skoring Semua Ide ({ideas.length})
            </h2>
            <p className="mt-1.5 max-w-2xl text-[13px] text-[#57534E] sm:text-sm">
              Skor kelayakan (1–5), dampak bagi Ibnu (1–5), total skor, dan
              penentuan kuadran otomatis sesuai tabel skoring pada LKPD.
            </p>
          </div>

          <button
            type="button"
            onClick={onAddIdea}
            className="no-print inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#292524] sm:w-auto sm:self-start"
          >
            <Plus className="h-4 w-4" />
            <span>Tambah Ide ke Tabel</span>
          </button>
        </div>

        {/* Search & Filter Controls */}
        <div className="no-print mt-5 grid grid-cols-1 gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-3 lg:grid-cols-12">
          <div className="relative sm:col-span-2 lg:col-span-5">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A8A29E]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama ide, fitur, atau manfaat..."
              className="w-full rounded-xl border border-[#DFD5C6] bg-white py-2.5 pr-4 pl-10 text-xs text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#D94826] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:col-span-2 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-7 lg:gap-3">
            <div className="lg:col-span-2">
              <select
                aria-label="Filter kuadran"
                value={quadrantFilter}
                onChange={(e) => setQuadrantFilter(e.target.value)}
                className="w-full rounded-xl border border-[#DFD5C6] bg-white px-2.5 py-2.5 text-xs font-semibold text-[#44403C] focus:border-[#D94826] focus:outline-none sm:px-3"
              >
                <option value="ALL">Semua Kuadran</option>
                <option value="I">Kuadran I (Utama)</option>
                <option value="II">Kuadran II (Pelengkap)</option>
                <option value="III">Kuadran III (Strategis)</option>
                <option value="IV">Kuadran IV (Tunda)</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                aria-label="Filter SCAMPER"
                value={scamperFilter}
                onChange={(e) => setScamperFilter(e.target.value)}
                className="w-full rounded-xl border border-[#DFD5C6] bg-white px-2.5 py-2.5 text-xs font-semibold text-[#44403C] focus:border-[#D94826] focus:outline-none sm:px-3"
              >
                <option value="ALL">Semua SCAMPER</option>
                {Object.values(SCAMPER_TECHNIQUES).map((t) => (
                  <option key={t.code} value={t.code}>
                    {t.code} — {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative col-span-2 sm:col-span-1 lg:col-span-3">
              <ArrowUpDown className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#A8A29E]" />
              <select
                aria-label="Urutkan tabel"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-xl border border-[#DFD5C6] bg-white py-2.5 pr-3 pl-9 text-xs font-semibold text-[#44403C] focus:border-[#D94826] focus:outline-none"
              >
                <option value="no">Urutan Nomor LKPD</option>
                <option value="total">Total Skor Tertinggi</option>
                <option value="impact">Impact Tertinggi</option>
                <option value="feasibility">Feasibility Tertinggi</option>
              </select>
            </div>
          </div>
        </div>

        {/* MOBILE VIEW (< md): Stacked Responsive Idea Cards — zero horizontal scroll! */}
        <div className="mt-4 space-y-3 md:hidden">
          {filteredIdeas.length === 0 ? (
            <div className="warm-card rounded-2xl p-6 text-center text-xs text-[#78716C]">
              Tidak ada ide yang cocok dengan pencarian atau filter.
            </div>
          ) : (
            filteredIdeas.map((idea) => {
              const qId = computeQuadrant(idea.feasibility, idea.impact);
              const q = QUADRANTS[qId];
              const sc = SCAMPER_TECHNIQUES[idea.scamper] || SCAMPER_TECHNIQUES.S;
              const isSelected = selectedId === idea.id;

              return (
                <article
                  key={`mob-${idea.id}`}
                  className={`warm-card rounded-2xl p-4 transition ${
                    isSelected
                      ? 'ring-2 ring-[#D94826]/40'
                      : idea.isTop3
                        ? 'border-l-4 border-l-[#15803D]'
                        : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-start gap-2.5">
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                          idea.isTop3
                            ? 'bg-[#15803D] text-white'
                            : 'bg-[#F4EDE2] text-[#57534E]'
                        }`}
                      >
                        {idea.no}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm leading-snug font-bold text-[#1C1917]">
                          {idea.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${q.badgeClass}`}
                          >
                            {q.code} · {q.shortName}
                          </span>
                          <span
                            className="inline-flex rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-bold"
                            style={{
                              color: sc.color,
                              backgroundColor: sc.bg,
                              borderColor: sc.border,
                            }}
                          >
                            {sc.code} · {sc.name}
                          </span>
                          {idea.isTop3 && (
                            <span className="inline-flex items-center gap-0.5 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-2 py-0.5 text-[10px] font-bold text-[#B45309]">
                              <Star className="h-2.5 w-2.5 fill-current" />
                              Top 3
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#57534E]">
                    {idea.description}
                  </p>

                  {/* 3-Col Score Strip */}
                  <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-[#FAF6F0] p-2.5 text-center font-mono">
                    <div>
                      <p className="text-[9.5px] font-semibold text-[#78716C] uppercase">
                        Feasibility
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#1C1917]">
                        {idea.feasibility}
                        <span className="text-[10px] text-[#A8A29E]">/5</span>
                      </p>
                    </div>
                    <div className="border-x border-[#E6DDD0]">
                      <p className="text-[9.5px] font-semibold text-[#78716C] uppercase">
                        Impact
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#15803D]">
                        {idea.impact}
                        <span className="text-[10px] text-[#A8A29E]">/5</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-[9.5px] font-semibold text-[#78716C] uppercase">
                        Total
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#D94826]">
                        {idea.feasibility + idea.impact}
                        <span className="text-[10px] text-[#A8A29E]">/10</span>
                      </p>
                    </div>
                  </div>

                  {/* Mobile Action Row */}
                  <div className="no-print mt-3 grid grid-cols-4 gap-1.5 border-t border-[#EFE7DB] pt-2.5">
                    <button
                      type="button"
                      onClick={() => onToggleTop3(idea.id)}
                      className={`inline-flex items-center justify-center gap-1 rounded-lg border py-2 text-[11px] font-semibold transition ${
                        idea.isTop3
                          ? 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]'
                          : 'border-[#E6DDD0] bg-white text-[#57534E]'
                      }`}
                    >
                      <Star
                        className={`h-3.5 w-3.5 ${idea.isTop3 ? 'fill-current' : ''}`}
                      />
                      <span>Top 3</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onFocusOnMatrix(idea.id)}
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#E6DDD0] bg-white py-2 text-[11px] font-semibold text-[#57534E]"
                    >
                      <Crosshair className="h-3.5 w-3.5 text-[#D94826]" />
                      <span>Peta</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onEditIdea(idea)}
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#E6DDD0] bg-white py-2 text-[11px] font-semibold text-[#57534E]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteIdea(idea.id)}
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#FECDD3] bg-[#FFF1F2] py-2 text-[11px] font-semibold text-[#BE123C]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </article>
              );
            })
          )}

          {/* Mobile Averages Footer Card */}
          {filteredIdeas.length > 0 && (
            <div className="rounded-2xl border border-[#DFD5C6] bg-[#1C1917] p-4 text-[#FAF6F0]">
              <p className="font-mono text-[10px] font-bold tracking-wider text-[#A8A29E] uppercase">
                Rata-Rata ({filteredIdeas.length} Ide Ditampilkan)
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-center">
                <div className="rounded-xl bg-[#292524] py-2">
                  <p className="text-[10px] text-[#A8A29E]">Feasibility</p>
                  <p className="text-sm font-bold text-white">{averages.f}/5</p>
                </div>
                <div className="rounded-xl bg-[#292524] py-2">
                  <p className="text-[10px] text-[#A8A29E]">Impact</p>
                  <p className="text-sm font-bold text-[#86EFAC]">{averages.i}/5</p>
                </div>
                <div className="rounded-xl bg-[#292524] py-2">
                  <p className="text-[10px] text-[#A8A29E]">Total</p>
                  <p className="text-sm font-bold text-[#FCA58E]">{averages.t}/10</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* DESKTOP & TABLET VIEW (md+): Full Data Table */}
        <div className="warm-card mt-4 hidden overflow-hidden rounded-2xl md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E6DDD0] bg-[#FAF6F0] font-mono text-[11px] font-bold tracking-wider text-[#78716C] uppercase">
                  <th className="w-12 px-4 py-3.5 text-center">No</th>
                  <th className="px-4 py-3.5">Nama / Ide Singkat &amp; USP</th>
                  <th className="w-24 px-3 py-3.5 text-center">SCAMPER</th>
                  <th className="w-28 px-3 py-3.5 text-center">Feasibility</th>
                  <th className="w-24 px-3 py-3.5 text-center">Impact</th>
                  <th className="w-24 px-3 py-3.5 text-center">Total</th>
                  <th className="w-40 px-3 py-3.5">Kuadran</th>
                  <th className="no-print w-32 px-4 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE7DB] text-xs">
                {filteredIdeas.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-6 py-10 text-center text-sm text-[#78716C]"
                    >
                      Tidak ada ide yang cocok dengan pencarian atau filter.
                    </td>
                  </tr>
                ) : (
                  filteredIdeas.map((idea) => {
                    const qId = computeQuadrant(idea.feasibility, idea.impact);
                    const q = QUADRANTS[qId];
                    const sc =
                      SCAMPER_TECHNIQUES[idea.scamper] || SCAMPER_TECHNIQUES.S;
                    const isSelected = selectedId === idea.id;

                    return (
                      <tr
                        key={idea.id}
                        className={`transition ${
                          isSelected
                            ? 'bg-[#FEF2EE]/70'
                            : idea.isTop3
                              ? 'bg-[#ECFDF3]/35 hover:bg-[#ECFDF3]/65'
                              : 'bg-white hover:bg-[#FAF6F0]/70'
                        }`}
                      >
                        <td className="px-4 py-3.5 text-center font-mono font-bold text-[#78716C]">
                          <div className="flex items-center justify-center">
                            {idea.isTop3 ? (
                              <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#15803D] text-white">
                                {idea.no}
                              </span>
                            ) : (
                              <span>{idea.no}</span>
                            )}
                          </div>
                        </td>

                        <td className="px-4 py-3.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-sm font-bold text-[#1C1917]">
                              {idea.title}
                            </span>
                            {idea.isTop3 && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#A7F3D0] bg-[#ECFDF3] px-2 py-0.5 text-[10px] font-bold text-[#15803D]">
                                <Star className="h-2.5 w-2.5 fill-current text-[#D97706]" />
                                Konsep Terpilih
                              </span>
                            )}
                          </div>
                          <p className="mt-1 line-clamp-2 max-w-md text-[11px] leading-relaxed text-[#78716C]">
                            {idea.description}
                          </p>
                        </td>

                        <td className="px-3 py-3.5 text-center">
                          <span
                            title={`${sc.name} (${sc.label})`}
                            className="inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 font-mono text-[11px] font-bold"
                            style={{
                              color: sc.color,
                              backgroundColor: sc.bg,
                              borderColor: sc.border,
                            }}
                          >
                            {sc.code}
                          </span>
                        </td>

                        <td className="px-3 py-3.5 text-center">
                          <span className="font-mono text-sm font-bold text-[#1C1917]">
                            {idea.feasibility}
                          </span>
                          <span className="font-mono text-[10px] text-[#A8A29E]">
                            /5
                          </span>
                        </td>

                        <td className="px-3 py-3.5 text-center">
                          <span className="font-mono text-sm font-bold text-[#15803D]">
                            {idea.impact}
                          </span>
                          <span className="font-mono text-[10px] text-[#A8A29E]">
                            /5
                          </span>
                        </td>

                        <td className="px-3 py-3.5 text-center">
                          <span className="inline-flex rounded-lg bg-[#1C1917] px-2.5 py-1 font-mono text-xs font-bold text-white">
                            {idea.feasibility + idea.impact}
                          </span>
                        </td>

                        <td className="px-3 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold ${q.badgeClass}`}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: q.color }}
                            />
                            {q.code} · {q.shortName}
                          </span>
                        </td>

                        <td className="no-print px-4 py-3.5 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => onToggleTop3(idea.id)}
                              title={
                                idea.isTop3
                                  ? 'Lepas dari Top 3 Terpilih'
                                  : 'Tandai sebagai Top 3 Terpilih'
                              }
                              className={`rounded-lg border p-1.5 transition ${
                                idea.isTop3
                                  ? 'border-[#FDE68A] bg-[#FFFBEB] text-[#D97706]'
                                  : 'border-[#E6DDD0] bg-white text-[#A8A29E] hover:text-[#D97706]'
                              }`}
                            >
                              <Star
                                className={`h-3.5 w-3.5 ${
                                  idea.isTop3 ? 'fill-current' : ''
                                }`}
                              />
                            </button>
                            <button
                              type="button"
                              onClick={() => onFocusOnMatrix(idea.id)}
                              title="Fokus di Matriks 2D"
                              className="rounded-lg border border-[#E6DDD0] bg-white p-1.5 text-[#57534E] transition hover:border-[#D94826] hover:text-[#D94826]"
                            >
                              <Crosshair className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onEditIdea(idea)}
                              title="Edit ide"
                              className="rounded-lg border border-[#E6DDD0] bg-white p-1.5 text-[#57534E] transition hover:border-[#1C1917] hover:text-[#1C1917]"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteIdea(idea.id)}
                              title="Hapus ide"
                              className="rounded-lg border border-[#FECDD3] bg-[#FFF1F2] p-1.5 text-[#BE123C] transition hover:bg-[#FFE4E6]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
              {filteredIdeas.length > 0 && (
                <tfoot>
                  <tr className="border-t border-[#DFD5C6] bg-[#FAF6F0] font-mono text-xs font-bold text-[#44403C]">
                    <td colSpan={3} className="px-4 py-3 text-right">
                      Rata-Rata ({filteredIdeas.length} ide ditampilkan):
                    </td>
                    <td className="px-3 py-3 text-center text-[#1C1917]">
                      {averages.f}
                    </td>
                    <td className="px-3 py-3 text-center text-[#15803D]">
                      {averages.i}
                    </td>
                    <td className="px-3 py-3 text-center text-[#D94826]">
                      {averages.t}
                    </td>
                    <td
                      colSpan={2}
                      className="px-3 py-3 text-[11px] font-normal text-[#78716C]"
                    >
                      Batas Kuadran I: F ≥ 4 &amp; I ≥ 4
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
