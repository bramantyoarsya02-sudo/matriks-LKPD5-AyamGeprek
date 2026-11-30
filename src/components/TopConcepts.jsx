import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ArrowUpRight,
  Smartphone,
  Clock,
  Flame,
  RotateCcw,
  ShieldCheck,
  Zap,
  Layers,
} from 'lucide-react';
import { SCAMPER_TECHNIQUES } from '../data/lkpdData';

const INITIAL_DEMO_MENUS = [
  { id: 'orig', name: 'Ayam Geprek Original', price: 'Rp15.000', stock: 6 },
  { id: 'moza', name: 'Ayam Geprek Mozzarella', price: 'Rp20.000', stock: 2 },
  { id: 'matah', name: 'Ayam Geprek Sambal Matah', price: 'Rp17.000', stock: 0 },
];

const PICKUP_SLOTS = ['12:00', '12:15', '12:30'];

export default function TopConcepts({ ideas, onFocusOnMatrix }) {
  const topIdeas = ideas.filter((i) => i.isTop3);

  // Interactive Mini-Prototype Simulation for Ibnu (demonstrating all 3 selected USP concepts!)
  const [menus, setMenus] = useState(INITIAL_DEMO_MENUS);
  const [selectedMenuId, setSelectedMenuId] = useState('orig');
  const [selectedSlot, setSelectedSlot] = useState('12:15');
  const [sambalLevel, setSambalLevel] = useState('Sedang');
  const [ticket, setTicket] = useState(null);

  const selectedMenu = menus.find((m) => m.id === selectedMenuId);

  const handleSimulateOrder = () => {
    if (!selectedMenu || selectedMenu.stock <= 0) return;
    setMenus((prev) =>
      prev.map((m) =>
        m.id === selectedMenu.id ? { ...m, stock: Math.max(0, m.stock - 1) } : m
      )
    );
    setTicket({
      code: `GP-${Math.floor(100 + Math.random() * 899)}`,
      menu: selectedMenu.name,
      slot: selectedSlot,
      sambal: sambalLevel,
    });
  };

  const resetDemo = () => {
    setMenus(INITIAL_DEMO_MENUS);
    setSelectedMenuId('orig');
    setSelectedSlot('12:15');
    setSambalLevel('Sedang');
    setTicket(null);
  };

  return (
    <section
      id="konsep"
      className="scroll-mt-28 border-t border-[#E5DDD0] py-10 sm:py-14 lg:scroll-mt-24 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider text-[#D94826] uppercase">
              <Award className="h-3.5 w-3.5" />
              <span>Tahap 3 · Eksekusi Konsep Fitur Digital</span>
            </div>
            <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#1C1917] sm:text-3xl">
              {topIdeas.length} Konsep Fitur Terpilih (Kuadran I)
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#57534E]">
              Tiga ide terbaik dari Kuadran Prioritas Utama yang dirumuskan
              menjadi konsep fitur pembeda (USP) untuk memecahkan masalah Ibnu
              secara langsung.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#A7F3D0] bg-[#ECFDF3] px-3 py-1 font-mono text-xs font-bold text-[#15803D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Siap Lanjut ke Tahap Prototipe
          </span>
        </div>

        {/* 3 Concept Cards */}
        {topIdeas.length === 0 ? (
          <div className="warm-card mt-6 rounded-2xl p-8 text-center text-sm text-[#78716C]">
            Belum ada ide yang ditandai sebagai Konsep Terpilih. Klik ikon
            bintang pada Matriks 2D atau Tabel Skor untuk memilih 3 konsep utama.
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {topIdeas.map((idea, index) => {
              const sc = SCAMPER_TECHNIQUES[idea.scamper] || SCAMPER_TECHNIQUES.S;
              const features = idea.fiturUtama || [
                idea.pembeliBenefit,
                idea.penjualBenefit,
              ];
              return (
                <article
                  key={idea.id}
                  className="warm-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-6"
                >
                  {/* Warm Top Accent Bar */}
                  <div
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{
                      background:
                        index === 0
                          ? '#D94826'
                          : index === 1
                            ? '#15803D'
                            : '#B45309',
                    }}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="font-mono text-[11px] font-bold tracking-wider text-[#78716C] uppercase">
                        Konsep 0{index + 1} · {sc.code} ({sc.name})
                      </span>
                      <span className="rounded-full bg-[#1C1917] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                        Skor {idea.feasibility + idea.impact}/10
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-extrabold text-[#1C1917]">
                      {idea.uspName || idea.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#D94826]">
                      Ide LKPD #{idea.no}: {idea.title}
                    </p>

                    <p className="mt-3 text-xs leading-relaxed text-[#57534E]">
                      {idea.description}
                    </p>

                    {/* Score Pills */}
                    <div className="mt-4 flex items-center gap-2 font-mono text-[11px]">
                      <span className="rounded-lg border border-[#E6DDD0] bg-[#FAF6F0] px-2.5 py-1 font-bold text-[#1C1917]">
                        Feasibility: {idea.feasibility}/5
                      </span>
                      <span className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF3] px-2.5 py-1 font-bold text-[#15803D]">
                        Impact: {idea.impact}/5
                      </span>
                    </div>

                    {/* Gambaran Fitur Utama */}
                    <div className="mt-4 border-t border-[#EFE7DB] pt-4">
                      <p className="font-mono text-[10px] font-bold tracking-wider text-[#78716C] uppercase">
                        Gambaran Fitur Utama
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {features.map((ft, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs leading-snug text-[#292524]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                            <span>{ft}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onFocusOnMatrix(idea.id)}
                    className="no-print mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#D94826] transition hover:underline"
                  >
                    <span>Lihat koordinat di Matriks 2D</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </article>
              );
            })}
          </div>
        )}

        {/* Rationale + Interactive Mini-Prototype Simulator for Ibnu */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Rationale Panel (7 cols) */}
          <div className="warm-card-soft flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-7">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#D94826] uppercase">
                Sinergi Unique Selling Point (USP)
              </span>
              <h3 className="font-display mt-1.5 text-2xl font-extrabold text-[#1C1917]">
                Mengapa 3 Konsep Ini Dipilih Dibanding Ide Lain?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                Ketiga konsep ini berada di puncak Kuadran I dan saling melengkapi
                menjadi satu alur pemesanan yang langsung menjawab HMW Ibnu tanpa
                membebani sisi penjual.
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF2EE] text-[#D94826]">
                    <Zap className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#1C1917]">
                      1. Langsung Menjawab Akar Masalah Kehabisan Stok
                    </h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#57534E]">
                      Gabungan <strong>Live Stok 1-Layar</strong> dan{' '}
                      <strong>Pre-Order Sebelum Datang</strong> memastikan Ibnu
                      tahu sisa porsi dan langsung mengunci pesanannya sebelum
                      berangkat.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF3] text-[#15803D]">
                    <Layers className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#1C1917]">
                      2. Kelayakan Teknis Tinggi (Feasibility 4–5)
                    </h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#57534E]">
                      Sangat realistis dibuat oleh tim XI PPLG 3 sebagai prototipe
                      web mobile ringan tanpa infrastruktur rumit.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#B45309]">
                    <Smartphone className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#1C1917]">
                      3. Ringkas Dipakai di HP Saat Jam Sibuk
                    </h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#57534E]">
                      Pemesanan sederhana lewat HP memangkas hambatan pengguna
                      baru agar pembeli bisa pesan ulang dalam hitungan detik.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Mobile Prototype Preview (5 cols) */}
          <div className="rounded-3xl border border-[#292524] bg-[#1C1917] p-5 text-[#FAF6F0] shadow-lg sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#D94826] text-white">
                  <Flame className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-wider text-[#FCA58E] uppercase">
                    Simulasi Mini Prototipe
                  </p>
                  <h4 className="font-display text-sm font-bold text-white">
                    Coba Alur Pesan ala Ibnu (1 Layar)
                  </h4>
                </div>
              </div>
              <button
                type="button"
                onClick={resetDemo}
                title="Ulang simulasi stok"
                className="no-print inline-flex items-center gap-1 rounded-lg border border-[#44403C] px-2 py-1 text-[10px] font-semibold text-[#D6D3D1] transition hover:border-[#78716C] hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Phone Screen Card */}
            <div className="mt-4 rounded-2xl bg-[#FAF6F0] p-4 text-[#1C1917]">
              <div className="flex items-center justify-between border-b border-[#E6DDD0] pb-2.5">
                <span className="font-display text-xs font-extrabold">
                  Geprek Express · Live Stok
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF3] px-2 py-0.5 font-mono text-[10px] font-bold text-[#15803D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                  Buka
                </span>
              </div>

              {/* Menu + Stock List in 1 Screen */}
              <div className="mt-3 space-y-2">
                {menus.map((m) => {
                  const soldOut = m.stock === 0;
                  const active = selectedMenuId === m.id && !soldOut;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      disabled={soldOut}
                      onClick={() => {
                        setSelectedMenuId(m.id);
                        setTicket(null);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition ${
                        soldOut
                          ? 'cursor-not-allowed border-[#E6DDD0] bg-[#F4EDE2]/60 opacity-55'
                          : active
                            ? 'border-[#D94826] bg-[#FEF2EE] ring-1 ring-[#D94826]'
                            : 'border-[#E6DDD0] bg-white hover:border-[#C9B9A3]'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-bold text-[#1C1917]">{m.name}</p>
                        <p className="font-mono text-[10px] text-[#78716C]">{m.price}</p>
                      </div>
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                          soldOut
                            ? 'bg-[#FFF1F2] text-[#BE123C]'
                            : m.stock <= 2
                              ? 'bg-[#FFFBEB] text-[#B45309]'
                              : 'bg-[#ECFDF3] text-[#15803D]'
                        }`}
                      >
                        {soldOut ? 'Habis' : `Sisa ${m.stock}`}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Sambal + Pickup Slot (stacked cleanly on phones, 2-col on sm+) */}
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-2">
                <div>
                  <p className="mb-1 text-[10px] font-bold text-[#78716C]">
                    Level Sambal
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {['Biasa', 'Sedang', 'Pedas'].map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setSambalLevel(lvl)}
                        className={`rounded-lg py-1.5 text-[11px] font-bold transition sm:py-1 sm:text-[10px] ${
                          sambalLevel === lvl
                            ? 'bg-[#1C1917] text-white'
                            : 'border border-[#E2D8C8] bg-white text-[#57534E]'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-1 flex items-center gap-1 text-[10px] font-bold text-[#78716C]">
                    <Clock className="h-3 w-3" />
                    Jam Ambil
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {PICKUP_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`rounded-lg py-1.5 font-mono text-[11px] font-bold transition sm:py-1 sm:text-[10px] ${
                          selectedSlot === slot
                            ? 'bg-[#D94826] text-white'
                            : 'border border-[#E2D8C8] bg-white text-[#57534E]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 1-Tap Pre-Order Button */}
              <button
                type="button"
                disabled={!selectedMenu || selectedMenu.stock === 0}
                onClick={handleSimulateOrder}
                className="mt-3.5 w-full rounded-xl bg-[#D94826] py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#BE3B1C] disabled:cursor-not-allowed disabled:bg-[#A8A29E]"
              >
                {selectedMenu && selectedMenu.stock > 0
                  ? `Pre-Order Sekarang (${selectedMenu.price})`
                  : 'Stok Habis — Pilih Menu Lain'}
              </button>

              {/* Confirmation Ticket */}
              {ticket && (
                <div className="mt-3 rounded-xl border border-[#A7F3D0] bg-[#ECFDF3] p-3 text-xs">
                  <div className="flex items-center justify-between font-mono font-bold text-[#15803D]">
                    <span>✓ Stok Terkunci untuk Ibnu!</span>
                    <span>#{ticket.code}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#1C1917]">
                    {ticket.menu} ({ticket.sambal}) · Siap diambil pukul{' '}
                    <strong>{ticket.slot}</strong>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
