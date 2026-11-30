import React from 'react';
import {
  MessageSquareQuote,
  CheckCircle2,
  CircleDot,
  Circle,
  Flame,
  Sparkles,
} from 'lucide-react';
import { LKPD_META, REFLEKSI_ITEMS } from '../data/lkpdData';

const DT_STEPS = [
  { name: 'Empathize', note: 'Persona Ibnu', status: 'done' },
  { name: 'Define', note: 'POV & HMW', status: 'done' },
  { name: 'Ideate', note: 'SCAMPER & Matriks', status: 'current' },
  { name: 'Prototype', note: '3 Fitur Terpilih', status: 'next' },
  { name: 'Test', note: 'Uji ke Pembeli', status: 'next' },
];

export default function ReflectionSection() {
  return (
    <>
      <section
        id="refleksi"
        className="scroll-mt-28 border-t border-[#E5DDD0] bg-[#F5EFE6]/60 py-10 sm:py-14 lg:scroll-mt-24 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          {/* Heading */}
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider text-[#4338CA] uppercase">
                <MessageSquareQuote className="h-3.5 w-3.5" />
                <span>Bagian D · Kesimpulan &amp; Refleksi Diri</span>
              </div>
              <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#1C1917] sm:text-3xl">
                Refleksi Proses Ideasi &amp; Kesiapan Prototipe
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#57534E]">
                Evaluasi kelompok atas efektivitas teknik SCAMPER, dasar seleksi
                3 ide terbaik, serta fitur unggulan yang paling menarik bagi
                calon pengguna.
              </p>
            </div>
          </div>

          {/* 3 Verbatim Reflection Cards */}
          <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {REFLEKSI_ITEMS.map((item) => (
              <article
                key={item.no}
                className="warm-card flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-[#FAF6F0] px-2.5 py-1 font-mono text-[11px] font-bold text-[#D94826]">
                      Refleksi 0{item.no}
                    </span>
                    <span className="text-[11px] font-semibold text-[#78716C]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-display mt-3.5 text-base leading-snug font-bold text-[#1C1917]">
                    {item.pertanyaan}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                    “{item.jawaban}”
                  </p>
                </div>

                <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#E6DDD0] bg-[#FAF6F0] p-3">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D94826]" />
                  <p className="text-[11px] leading-snug font-semibold text-[#57534E]">
                    {item.sorotan}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Design Thinking Stage Progress Strip */}
          <div className="warm-card mt-6 rounded-3xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-[#1C1917]">
                Posisi LKPD dalam Alur Design Thinking
              </h3>
              <span className="font-mono text-[11px] font-semibold text-[#78716C]">
                Tahap Aktif: Ideate → Prototype
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5 sm:gap-3">
              {DT_STEPS.map((step, idx) => {
                const isDone = step.status === 'done';
                const isCurrent = step.status === 'current';
                return (
                  <div
                    key={step.name}
                    className={`rounded-2xl border p-3.5 transition ${
                      idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                    } ${
                      isCurrent
                        ? 'border-[#D94826] bg-[#FEF2EE]'
                        : isDone
                          ? 'border-[#A7F3D0] bg-[#ECFDF3]/60'
                          : 'border-[#E6DDD0] bg-[#FAF6F0]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-[#78716C]">
                        0{idx + 1}
                      </span>
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                      ) : isCurrent ? (
                        <CircleDot className="h-4 w-4 text-[#D94826]" />
                      ) : (
                        <Circle className="h-4 w-4 text-[#A8A29E]" />
                      )}
                    </div>
                    <p className="font-display mt-2 text-sm font-bold text-[#1C1917]">
                      {step.name}
                    </p>
                    <p className="text-[11px] text-[#57534E]">{step.note}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="border-t border-[#E5DDD0] bg-[#1C1917] py-10 text-[#D6D3D1]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D94826] text-white">
                <Flame className="h-4 w-4" />
              </div>
              <span className="font-display text-lg font-bold text-white">
                {LKPD_META.namaAplikasi}
              </span>
              <span className="rounded-md bg-[#292524] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#FCA58E]">
                {LKPD_META.kelas}
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#A8A29E]">
              {LKPD_META.mataPelajaran} · Topik {LKPD_META.topik} ·{' '}
              {LKPD_META.subMateri} (Semester {LKPD_META.semester}).
            </p>
          </div>

          <div className="text-xs">
            <p className="font-mono text-[10px] font-bold tracking-wider text-[#A8A29E] uppercase">
              Disusun Oleh Kelompok XI PPLG 3
            </p>
            <p className="mt-1.5 font-medium text-white">
              {LKPD_META.anggota.map((a) => a.nama).join(' · ')}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
