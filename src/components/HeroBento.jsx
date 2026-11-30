import React, { useState } from 'react';
import {
  ArrowDownRight,
  Users,
  Target,
  Sparkles,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Plus,
  CheckCircle2,
  UserCheck,
} from 'lucide-react';
import { LKPD_META, QUADRANTS } from '../data/lkpdData';

export default function HeroBento({ stats, onAddIdea }) {
  const [showTujuan, setShowTujuan] = useState(false);

  return (
    <section id="ringkasan" className="scroll-mt-24 pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Metadata Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBCFC2] bg-[#FEF2EE] px-3 py-1 text-[11px] font-bold tracking-wide text-[#C23B1B] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              {LKPD_META.topik}
            </span>
            <span className="rounded-full border border-[#E5DDD0] bg-white px-3 py-1 text-[11px] font-semibold text-[#57534E]">
              {LKPD_META.mataPelajaran}
            </span>
            <span className="hidden rounded-full border border-[#E5DDD0] bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#78716C] sm:inline-block">
              Semester {LKPD_META.semester}
            </span>
          </div>
          <span className="font-mono text-xs font-medium text-[#78716C]">
            Sub Materi: <strong className="text-[#1C1917]">{LKPD_META.subMateri}</strong>
          </span>
        </div>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* LEFT MAIN EDITORIAL HERO CARD (7 cols) */}
          <div className="warm-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div>
              <h1 className="font-display text-3xl leading-[1.12] font-extrabold tracking-tight text-[#1C1917] sm:text-4xl lg:text-[42px]">
                Saring Ide <span className="text-[#D94826]">Ayam Geprek</span>{' '}
                Paling Layak &amp; Berdampak.
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                {LKPD_META.capaianPembelajaran}
              </p>

              {/* HMW Espresso Dark Spotlight */}
              <div className="mt-6 rounded-2xl bg-[#1C1917] p-5 text-[#FAF6F0] shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D94826]/20 px-2.5 py-1 text-[11px] font-semibold text-[#FCA58E]">
                    <UserCheck className="h-3.5 w-3.5" />
                    User Persona: {LKPD_META.persona.nama} ({LKPD_META.persona.peran})
                  </span>
                  <span className="font-mono text-[10px] tracking-wider text-[#A8A29E] uppercase">
                    How Might We (HMW)
                  </span>
                </div>
                <blockquote className="font-display mt-3 text-lg leading-snug font-bold text-white sm:text-xl">
                  “{LKPD_META.persona.hmw}”
                </blockquote>
                <p className="mt-2 text-xs leading-relaxed text-[#D6D3D1]">
                  Masalah inti: {LKPD_META.persona.masalah}
                </p>
              </div>
            </div>

            {/* Action Buttons + Workflow Mini Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#matriks"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D94826] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#BE3B1C]"
              >
                <span>Buka Matriks Prioritas</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#konsep"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DFD5C6] bg-[#FAF6F0] px-4 py-2.5 text-sm font-semibold text-[#1C1917] transition hover:border-[#C9B9A3] hover:bg-[#F4EDE2]"
              >
                <Target className="h-4 w-4 text-[#15803D]" />
                <span>Lihat 3 Konsep Terpilih</span>
              </a>
              <button
                type="button"
                onClick={onAddIdea}
                className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#C9B9A3] px-4 py-2.5 text-sm font-semibold text-[#57534E] transition hover:border-[#D94826] hover:text-[#D94826]"
              >
                <Plus className="h-4 w-4" />
                <span>Simulasi Ide Baru</span>
              </button>
            </div>
          </div>

          {/* RIGHT STACKED BENTO (5 cols) */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* 2x2 Live KPI Bento */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="warm-card rounded-2xl p-4 sm:p-5">
                <p className="text-[11px] font-semibold tracking-wide text-[#78716C] uppercase">
                  Total Ide Matriks
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-bold text-[#1C1917]">
                    {stats.total}
                  </span>
                  <span className="text-xs font-medium text-[#78716C]">
                    ide solusi
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-[#78716C]">
                  <span className="font-semibold text-[#15803D]">
                    {stats.top3Count} terpilih
                  </span>{' '}
                  ke tahap prototipe
                </p>
              </div>

              <div className="warm-card rounded-2xl p-4 sm:p-5">
                <p className="text-[11px] font-semibold tracking-wide text-[#78716C] uppercase">
                  Kuadran I Utama
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-bold text-[#15803D]">
                    {stats.quadrantCounts.I}
                  </span>
                  <span className="font-mono text-xs text-[#78716C]">
                    / {stats.total}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-1.5">
                  {(['I', 'II', 'III', 'IV']).map((q) => (
                    <span
                      key={q}
                      title={`${QUADRANTS[q].code}: ${stats.quadrantCounts[q]} ide`}
                      className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold"
                      style={{
                        color: QUADRANTS[q].color,
                        backgroundColor: QUADRANTS[q].bg,
                        borderColor: QUADRANTS[q].border,
                      }}
                    >
                      {q}:{stats.quadrantCounts[q]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="warm-card rounded-2xl p-4 sm:p-5">
                <p className="text-[11px] font-semibold tracking-wide text-[#78716C] uppercase">
                  Rata-Rata Feasibility
                </p>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-mono text-2xl font-bold text-[#1C1917]">
                    {stats.avgFeasibility}
                  </span>
                  <span className="font-mono text-xs text-[#78716C]">/ 5.0</span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EFE7DB]">
                  <div
                    className="h-full rounded-full bg-[#D94826] transition-all duration-300"
                    style={{ width: `${(Number(stats.avgFeasibility) / 5) * 100}%` }}
                  />
                </div>
              </div>

              <div className="warm-card rounded-2xl p-4 sm:p-5">
                <p className="text-[11px] font-semibold tracking-wide text-[#78716C] uppercase">
                  Rata-Rata Impact
                </p>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-mono text-2xl font-bold text-[#1C1917]">
                    {stats.avgImpact}
                  </span>
                  <span className="font-mono text-xs text-[#78716C]">/ 5.0</span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EFE7DB]">
                  <div
                    className="h-full rounded-full bg-[#15803D] transition-all duration-300"
                    style={{ width: `${(Number(stats.avgImpact) / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Team Identity Card */}
            <div className="warm-card-soft flex-1 rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#D94826]" />
                  <h2 className="font-display text-sm font-bold text-[#1C1917]">
                    Identitas Kelompok · {LKPD_META.kelas}
                  </h2>
                </div>
                <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#57534E]">
                  4 Anggota
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {LKPD_META.anggota.map((member) => (
                  <div
                    key={member.no}
                    className="flex items-center gap-2.5 rounded-xl border border-[#E5DDD0] bg-white px-3 py-2"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FEF2EE] font-mono text-[11px] font-bold text-[#C23B1B]">
                      {member.inisial}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#1C1917]">
                        {member.nama}
                      </p>
                      <p className="font-mono text-[10px] text-[#78716C]">
                        Anggota 0{member.no}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Collapsible Petunjuk Kerja & Tujuan Kegiatan Strip */}
        <div className="warm-card mt-5 overflow-hidden rounded-2xl">
          <button
            type="button"
            onClick={() => setShowTujuan((v) => !v)}
            className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition hover:bg-[#FAF6F0]"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-[#D94826]" />
              <span className="text-xs font-bold text-[#1C1917] sm:text-sm">
                Alur Petunjuk Kerja (3 Tahap) &amp; Tujuan Kegiatan LKPD
              </span>
              <span className="rounded-full bg-[#F4EDE2] px-2.5 py-0.5 text-[11px] font-medium text-[#57534E]">
                4 Tujuan · 3 Tahapan Ideate
              </span>
            </div>
            {showTujuan ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-[#78716C]" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-[#78716C]" />
            )}
          </button>

          {showTujuan && (
            <div className="grid grid-cols-1 gap-6 border-t border-[#E6DDD0] bg-[#FCF9F5] p-5 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] font-bold tracking-wider text-[#D94826] uppercase">
                  Alur Pengerjaan LKPD
                </p>
                <div className="mt-3 space-y-2.5">
                  {LKPD_META.persona.tahapan.map((item) => (
                    <div
                      key={item.tahap}
                      className="rounded-xl border border-[#E6DDD0] bg-white p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[#1C1917] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                          {item.tahap}
                        </span>
                        <h3 className="text-xs font-bold text-[#1C1917]">
                          {item.judul}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                        {item.ringkas}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-bold tracking-wider text-[#15803D] uppercase">
                  4 Tujuan Kegiatan Pembelajaran
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {LKPD_META.tujuanKegiatan.map((tujuan, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-[#E6DDD0] bg-white p-3.5"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                      <p className="text-xs leading-relaxed text-[#44403C]">
                        {tujuan}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
