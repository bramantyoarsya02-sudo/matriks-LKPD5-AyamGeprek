import React, { useMemo, useRef, useState } from 'react';
import {
  Crosshair,
  LayoutGrid,
  Star,
  Pencil,
  Trash2,
  Move,
  Store,
  ShoppingBag,
  Sparkles,
  Check,
} from 'lucide-react';
import {
  QUADRANTS,
  SCAMPER_TECHNIQUES,
  computeQuadrant,
} from '../data/lkpdData';

const X_PCT = (v) => 7 + (v - 1) * 19.75; // 1->7%, 3.5->56.375%, 4->66.25%, 5->86%
const Y_PCT = (v) => 11 + (v - 1) * 18.5; // 1->11%, 3.5->57.25%, 4->66.5%, 5->85% (from bottom)
const DIVIDER_X = X_PCT(3.5);
const DIVIDER_Y_BOTTOM = Y_PCT(3.5);

export default function PriorityMatrix({
  ideas,
  selectedId,
  onSelectIdea,
  onUpdateScores,
  onToggleTop3,
  onEditIdea,
  onDeleteIdea,
}) {
  const [viewMode, setViewMode] = useState('scatter'); // 'scatter' | 'board'
  const [quadrantFilter, setQuadrantFilter] = useState('ALL'); // 'ALL' | 'I' | 'II' | 'III' | 'IV' | 'TOP3'
  const [dragState, setDragState] = useState(null); // { id, title, f, i, startX, startY, moved }
  const canvasRef = useRef(null);

  const visibleIdeas = useMemo(() => {
    return ideas.filter((idea) => {
      if (quadrantFilter === 'ALL') return true;
      if (quadrantFilter === 'TOP3') return idea.isTop3;
      return computeQuadrant(idea.feasibility, idea.impact) === quadrantFilter;
    });
  }, [ideas, quadrantFilter]);

  // Group ideas sharing exact (feasibility, impact) so they stack cleanly without overlapping
  const clusters = useMemo(() => {
    const map = new Map();
    visibleIdeas.forEach((idea) => {
      const f = dragState?.id === idea.id && dragState.moved ? dragState.f : idea.feasibility;
      const i = dragState?.id === idea.id && dragState.moved ? dragState.i : idea.impact;
      const key = `${f}-${i}`;
      if (!map.has(key)) map.set(key, { f, i, items: [] });
      map.get(key).items.push(idea);
    });
    return Array.from(map.values());
  }, [visibleIdeas, dragState]);

  const quadrantCounts = useMemo(() => {
    const c = { I: 0, II: 0, III: 0, IV: 0 };
    ideas.forEach((idea) => {
      c[computeQuadrant(idea.feasibility, idea.impact)] += 1;
    });
    return c;
  }, [ideas]);

  const selectedIdea =
    ideas.find((it) => it.id === selectedId) || ideas[0] || null;
  const selectedQuadrant = selectedIdea
    ? QUADRANTS[computeQuadrant(selectedIdea.feasibility, selectedIdea.impact)]
    : null;
  const selectedScamper = selectedIdea
    ? SCAMPER_TECHNIQUES[selectedIdea.scamper] || SCAMPER_TECHNIQUES.S
    : null;

  const clientToCoords = (clientX, clientY) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return { f: 3, i: 3 };
    const relX = ((clientX - rect.left) / rect.width) * 100;
    const relBottom = ((rect.bottom - clientY) / rect.height) * 100;
    const rawF = 1 + (relX - 7) / 19.75;
    const rawI = 1 + (relBottom - 11) / 18.5;
    const f = Math.min(5, Math.max(1, Math.round(rawF)));
    const i = Math.min(5, Math.max(1, Math.round(rawI)));
    return { f, i };
  };

  const handlePointerDown = (e, idea) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    onSelectIdea(idea.id);
    setDragState({
      id: idea.id,
      title: idea.title,
      f: idea.feasibility,
      i: idea.impact,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    });
  };

  const handlePointerMove = (e) => {
    if (!dragState) return;
    const dist = Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY);
    if (dist > 6 || dragState.moved) {
      const { f, i } = clientToCoords(e.clientX, e.clientY);
      setDragState((prev) => (prev ? { ...prev, f, i, moved: true } : null));
    }
  };

  const handlePointerUp = () => {
    if (!dragState) return;
    if (dragState.moved) {
      onUpdateScores(dragState.id, dragState.f, dragState.i);
    }
    setDragState(null);
  };

  const filterButtons = [
    { id: 'ALL', label: `Semua (${ideas.length})` },
    { id: 'TOP3', label: `Top 3 (${ideas.filter((i) => i.isTop3).length})` },
    { id: 'I', label: `Kuadran I (${quadrantCounts.I})`, color: QUADRANTS.I.color },
    { id: 'II', label: `Kuadran II (${quadrantCounts.II})`, color: QUADRANTS.II.color },
    { id: 'III', label: `Kuadran III (${quadrantCounts.III})`, color: QUADRANTS.III.color },
    { id: 'IV', label: `Kuadran IV (${quadrantCounts.IV})`, color: QUADRANTS.IV.color },
  ];

  return (
    <section
      id="matriks"
      className="scroll-mt-28 border-t border-[#E5DDD0] py-10 sm:py-14 lg:scroll-mt-24 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider text-[#15803D] uppercase">
              <Crosshair className="h-3.5 w-3.5" />
              <span>Tahap 2 · Opsi 2 Penyaringan Ide</span>
            </div>
            <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#1C1917] sm:text-3xl">
              Matriks Prioritas Feasibility vs Impact
            </h2>
            <p className="mt-1.5 max-w-2xl text-[13px] text-[#57534E] sm:text-sm">
              Ketuk ide untuk melihat detail &amp; ubah skor, atau{' '}
              <strong className="text-[#1C1917]">seret (drag)</strong> chip pada
              peta 2D untuk menguji perpindahan kuadran secara langsung.
            </p>
          </div>

          {/* View Mode Toggle (full width on mobile, auto on sm+) */}
          <div className="no-print grid w-full grid-cols-2 rounded-xl border border-[#DFD5C6] bg-[#F4EDE2] p-1 sm:inline-flex sm:w-auto sm:self-start">
            <button
              type="button"
              onClick={() => setViewMode('scatter')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition sm:py-1.5 sm:px-3.5 ${
                viewMode === 'scatter'
                  ? 'bg-[#1C1917] text-white shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <Crosshair className="h-3.5 w-3.5" />
              <span>Peta 2D</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('board')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition sm:py-1.5 sm:px-3.5 ${
                viewMode === 'board'
                  ? 'bg-[#1C1917] text-white shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Papan 4 Kuadran</span>
            </button>
          </div>
        </div>

        {/* Filter Chips (single smooth horizontal scroll row on mobile) */}
        <div className="no-print no-scrollbar -mx-3.5 mt-4 flex items-center gap-2 overflow-x-auto px-3.5 pb-1 sm:mx-0 sm:mt-5 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {filterButtons.map((btn) => {
            const active = quadrantFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setQuadrantFilter(btn.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#1C1917] bg-[#1C1917] text-white shadow-xs'
                    : 'border-[#E2D8C8] bg-white text-[#57534E] hover:border-[#C9B9A3] hover:bg-[#FAF6F0]'
                }`}
              >
                {btn.color && !active && (
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: btn.color }}
                  />
                )}
                {btn.id === 'TOP3' && (
                  <Star className="h-3 w-3 fill-current text-[#D97706]" />
                )}
                <span>{btn.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Workspace: 8-col Matrix + 4-col Inspector */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-12">
          {/* LEFT: MATRIX OR BOARD (8 cols) */}
          <div className="lg:col-span-8">
            {viewMode === 'scatter' ? (
              <div className="warm-card rounded-2xl p-3.5 sm:rounded-3xl sm:p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#1C1917] sm:text-base">
                      Peta Koordinat Kelayakan (X) vs Dampak (Y)
                    </h3>
                    <p className="text-[11px] text-[#78716C] sm:text-xs">
                      Garis putus-putus di nilai 3.5 memisahkan 4 kuadran prioritas.
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF6F0] px-2.5 py-1 text-[10.5px] font-medium text-[#57534E] sm:text-[11px]">
                    <Move className="h-3 w-3 text-[#D94826]" />
                    <span className="sm:hidden">Ketuk / seret nomor ide</span>
                    <span className="hidden sm:inline">Bisa geser (drag) chip ide</span>
                  </div>
                </div>

                {/* Coordinate Plane Container with Exact-Aligned Y Rail */}
                <div className="flex items-stretch gap-1 sm:gap-2">
                  {/* Y-Axis Label + Exact Tick Rail */}
                  <div className="flex shrink-0 items-stretch">
                    <div className="flex w-3.5 items-center justify-center sm:w-5">
                      <span className="-rotate-90 font-mono text-[9px] font-bold tracking-widest text-[#78716C] uppercase whitespace-nowrap sm:text-[10px]">
                        Impact (1–5) →
                      </span>
                    </div>
                    <div className="relative h-[380px] w-4 sm:h-[620px] sm:w-6">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <span
                          key={`y-${val}`}
                          className="pointer-events-none absolute right-0.5 translate-y-1/2 font-mono text-[10px] font-semibold text-[#78716C] sm:right-1 sm:text-[11px]"
                          style={{ bottom: `${Y_PCT(val)}%` }}
                        >
                          {val}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Interactive Plot Canvas + X-Axis Rail */}
                  <div className="min-w-0 flex-1">
                    <div
                      ref={canvasRef}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerCancel={handlePointerUp}
                      className="matrix-dot-bg relative h-[380px] w-full overflow-hidden rounded-2xl border border-[#D8CCBA] bg-[#FCF9F4] select-none sm:h-[620px]"
                    >
                      {/* 4 Quadrant Background Washes */}
                      <div
                        className="pointer-events-none absolute top-0 left-0"
                        style={{
                          width: `${DIVIDER_X}%`,
                          height: `${100 - DIVIDER_Y_BOTTOM}%`,
                          backgroundColor: QUADRANTS.III.tint,
                        }}
                      />
                      <div
                        className="pointer-events-none absolute top-0 right-0"
                        style={{
                          width: `${100 - DIVIDER_X}%`,
                          height: `${100 - DIVIDER_Y_BOTTOM}%`,
                          backgroundColor: QUADRANTS.I.tint,
                        }}
                      />
                      <div
                        className="pointer-events-none absolute bottom-0 left-0"
                        style={{
                          width: `${DIVIDER_X}%`,
                          height: `${DIVIDER_Y_BOTTOM}%`,
                          backgroundColor: QUADRANTS.IV.tint,
                        }}
                      />
                      <div
                        className="pointer-events-none absolute right-0 bottom-0"
                        style={{
                          width: `${100 - DIVIDER_X}%`,
                          height: `${DIVIDER_Y_BOTTOM}%`,
                          backgroundColor: QUADRANTS.II.tint,
                        }}
                      />

                      {/* Subtle Integer Grid Lines */}
                      {[1, 2, 3, 4, 5].map((val) => (
                        <React.Fragment key={val}>
                          <div
                            className="pointer-events-none absolute top-0 bottom-0 border-l border-[#E7DDD0]/80"
                            style={{ left: `${X_PCT(val)}%` }}
                          />
                          <div
                            className="pointer-events-none absolute right-0 left-0 border-t border-[#E7DDD0]/80"
                            style={{ bottom: `${Y_PCT(val)}%` }}
                          />
                        </React.Fragment>
                      ))}

                      {/* Quadrant Divider Lines at 3.5 */}
                      <div
                        className="pointer-events-none absolute top-0 bottom-0 border-l-2 border-dashed border-[#B7A68E]"
                        style={{ left: `${DIVIDER_X}%` }}
                      />
                      <div
                        className="pointer-events-none absolute right-0 left-0 border-t-2 border-dashed border-[#B7A68E]"
                        style={{ bottom: `${DIVIDER_Y_BOTTOM}%` }}
                      />

                      {/* Quadrant Labels (compact on phone, descriptive on sm+) */}
                      <div className="pointer-events-none absolute top-2 left-2 sm:top-2.5 sm:left-3">
                        <span className="inline-flex items-center rounded-md bg-white/85 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#4338CA] backdrop-blur-xs sm:px-2 sm:text-[10px]">
                          <span className="sm:hidden">K-III Strategis</span>
                          <span className="hidden sm:inline">K-III · Proyek Strategis</span>
                        </span>
                      </div>
                      <div
                        className="pointer-events-none absolute top-2 sm:top-2.5"
                        style={{ left: `calc(${DIVIDER_X}% + 6px)` }}
                      >
                        <span className="inline-flex items-center rounded-md bg-[#ECFDF3]/95 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#15803D] ring-1 ring-[#A7F3D0] sm:px-2 sm:text-[10px]">
                          <span className="sm:hidden">K-I Utama ★</span>
                          <span className="hidden sm:inline">K-I · Prioritas Utama ★</span>
                        </span>
                      </div>
                      <div className="pointer-events-none absolute bottom-2 left-2 sm:bottom-2.5 sm:left-3">
                        <span className="inline-flex items-center rounded-md bg-white/85 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#BE123C] backdrop-blur-xs sm:px-2 sm:text-[10px]">
                          <span className="sm:hidden">K-IV Tunda</span>
                          <span className="hidden sm:inline">K-IV · Tunda / Evaluasi</span>
                        </span>
                      </div>
                      <div
                        className="pointer-events-none absolute bottom-2 sm:bottom-2.5"
                        style={{ left: `calc(${DIVIDER_X}% + 6px)` }}
                      >
                        <span className="inline-flex items-center rounded-md bg-[#FFFBEB]/95 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#B45309] ring-1 ring-[#FDE68A] sm:px-2 sm:text-[10px]">
                          <span className="sm:hidden">K-II Pelengkap</span>
                          <span className="hidden sm:inline">K-II · Pelengkap Cepat</span>
                        </span>
                      </div>

                      {/* Drag Target Crosshair Indicator */}
                      {dragState?.moved && (
                        <div
                          className="pointer-events-none absolute z-30 -translate-x-1/2 translate-y-1/2 transition-all duration-75"
                          style={{
                            left: `${X_PCT(dragState.f)}%`,
                            bottom: `${Y_PCT(dragState.i)}%`,
                          }}
                        >
                          <div className="h-9 w-9 rounded-full border-2 border-dashed border-[#D94826] bg-[#D94826]/10 sm:h-10 sm:w-10" />
                          <div className="mt-1 -translate-x-1/3 rounded-lg bg-[#1C1917] px-2 py-1 font-mono text-[9.5px] font-bold whitespace-nowrap text-white shadow-lg sm:px-2.5 sm:text-[10px]">
                            F:{dragState.f} · I:{dragState.i} → K-
                            {computeQuadrant(dragState.f, dragState.i)}
                          </div>
                        </div>
                      )}

                      {/* Idea Clusters: 2-col compact numbered badges on mobile (< sm), full readable chips on sm+ */}
                      {clusters.map((cluster) => {
                        const qId = computeQuadrant(cluster.f, cluster.i);
                        const qStyle = QUADRANTS[qId];
                        const useCompactGridOnMobile = cluster.items.length >= 3;
                        return (
                          <div
                            key={`${cluster.f}-${cluster.i}`}
                            className={`absolute z-10 -translate-x-1/2 translate-y-1/2 ${
                              useCompactGridOnMobile
                                ? 'grid grid-cols-2 gap-1 sm:flex sm:flex-col sm:items-center sm:gap-[3px]'
                                : 'flex flex-col items-center gap-1 sm:gap-[3px]'
                            }`}
                            style={{
                              left: `${X_PCT(cluster.f)}%`,
                              bottom: `${Y_PCT(cluster.i)}%`,
                            }}
                          >
                            {/* Exact coordinate beacon dot */}
                            <span
                              className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 sm:h-2.5 sm:w-2.5"
                              style={{ backgroundColor: qStyle.color }}
                            />

                            {cluster.items.map((idea) => {
                              const isSelected = selectedIdea?.id === idea.id;
                              const isDragging =
                                dragState?.id === idea.id && dragState.moved;
                              return (
                                <button
                                  key={idea.id}
                                  type="button"
                                  onPointerDown={(e) => handlePointerDown(e, idea)}
                                  onClick={() => onSelectIdea(idea.id)}
                                  title={`#${idea.no} ${idea.title} (F:${idea.feasibility}, I:${idea.impact}) — Seret untuk mengubah skor`}
                                  className={`group relative flex touch-none cursor-grab items-center justify-center gap-0.5 rounded-lg border px-1.5 py-1 text-left font-semibold shadow-xs transition active:cursor-grabbing sm:max-w-[144px] sm:justify-start sm:gap-1.5 sm:px-2 sm:py-[3px] sm:text-[11px] ${
                                    isSelected
                                      ? 'z-20 scale-[1.06] border-[#1C1917] bg-[#1C1917] text-white shadow-md ring-2 ring-[#D94826]/40 sm:scale-[1.04]'
                                      : idea.isTop3
                                        ? 'border-[#15803D] bg-white text-[#1C1917] hover:border-[#D94826]'
                                        : 'border-[#D8CCBA] bg-white/95 text-[#292524] hover:border-[#1C1917]'
                                  } ${isDragging ? 'opacity-80 ring-2 ring-[#D94826]' : ''}`}
                                >
                                  <span
                                    className={`flex h-4 min-w-4 shrink-0 items-center justify-center rounded px-0.5 font-mono text-[10px] font-bold sm:px-0 sm:text-[9px] ${
                                      isSelected
                                        ? 'bg-[#D94826] text-white'
                                        : idea.isTop3
                                          ? 'bg-[#ECFDF3] text-[#15803D]'
                                          : 'bg-[#F4EDE2] text-[#57534E]'
                                    }`}
                                  >
                                    {idea.no}
                                  </span>
                                  {/* Show full text label on tablet/desktop (sm+), keep mobile super clean without overlap */}
                                  <span className="hidden truncate sm:inline">
                                    {idea.title}
                                  </span>
                                  {idea.isTop3 && (
                                    <Star
                                      className={`h-2.5 w-2.5 shrink-0 fill-current sm:h-3 sm:w-3 ${
                                        isSelected
                                          ? 'text-[#FBBF24]'
                                          : 'text-[#D97706]'
                                      }`}
                                    />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>

                    {/* X-Axis Tick Numbers */}
                    <div className="relative mt-1.5 h-4 sm:mt-2 sm:h-5">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <span
                          key={`x-${val}`}
                          className="absolute -translate-x-1/2 font-mono text-[10px] font-semibold text-[#78716C] sm:text-[11px]"
                          style={{ left: `${X_PCT(val)}%` }}
                        >
                          {val}
                        </span>
                      ))}
                    </div>
                    <div className="mt-1 flex items-center justify-between font-mono text-[9px] font-bold tracking-wider text-[#78716C] uppercase sm:text-[10px]">
                      <span>← Sulit</span>
                      <span>Feasibility (1–5)</span>
                      <span>Mudah →</span>
                    </div>
                  </div>
                </div>

                {/* Mobile-only Quick Legend & Selector Strip right below the 2D canvas */}
                <div className="mt-3.5 border-t border-[#EFE7DB] pt-3 sm:hidden">
                  <p className="mb-2 font-mono text-[10px] font-bold tracking-wider text-[#78716C] uppercase">
                    Keterangan Nomor Ide (Ketuk untuk Inspeksi)
                  </p>
                  <div className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1">
                    {visibleIdeas.map((idea) => {
                      const isSelected = selectedIdea?.id === idea.id;
                      return (
                        <button
                          key={`leg-${idea.id}`}
                          type="button"
                          onClick={() => onSelectIdea(idea.id)}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition ${
                            isSelected
                              ? 'border-[#1C1917] bg-[#1C1917] text-white'
                              : 'border-[#E6DDD0] bg-[#FAF6F0] text-[#292524]'
                          }`}
                        >
                          <span
                            className={`rounded px-1 font-mono text-[10px] font-bold ${
                              isSelected
                                ? 'bg-[#D94826] text-white'
                                : 'bg-white text-[#57534E]'
                            }`}
                          >
                            #{idea.no}
                          </span>
                          <span className="max-w-[155px] truncate">{idea.title}</span>
                          {idea.isTop3 && (
                            <Star className="h-3 w-3 shrink-0 fill-current text-[#D97706]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              /* PAPAN 4 KUADRAN (2x2 Architectural Grid) */
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                {(['I', 'II', 'III', 'IV']).map((qId) => {
                  const q = QUADRANTS[qId];
                  const items = visibleIdeas.filter(
                    (it) => computeQuadrant(it.feasibility, it.impact) === qId
                  );
                  return (
                    <div
                      key={qId}
                      className="warm-card flex flex-col rounded-2xl p-4 sm:min-h-[260px]"
                      style={{ borderTop: `3px solid ${q.color}` }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span
                            className="font-mono text-[10px] font-bold tracking-wider uppercase"
                            style={{ color: q.color }}
                          >
                            {q.code} · {q.criteria}
                          </span>
                          <h3 className="font-display text-base font-bold text-[#1C1917]">
                            {q.name}
                          </h3>
                        </div>
                        <span
                          className="rounded-full border px-2.5 py-0.5 font-mono text-xs font-bold"
                          style={{
                            color: q.color,
                            backgroundColor: q.bg,
                            borderColor: q.border,
                          }}
                        >
                          {items.length}
                        </span>
                      </div>

                      <div className="mt-3 flex-1 space-y-2">
                        {items.length === 0 ? (
                          <div className="flex h-24 items-center justify-center rounded-xl border border-dashed border-[#E2D8C8] bg-[#FAF6F0]/70 p-4 text-center text-xs text-[#78716C] sm:h-36">
                            Belum ada ide di kuadran ini.
                          </div>
                        ) : (
                          items.map((idea) => {
                            const isSelected = selectedIdea?.id === idea.id;
                            return (
                              <button
                                key={idea.id}
                                type="button"
                                onClick={() => onSelectIdea(idea.id)}
                                className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                                  isSelected
                                    ? 'border-[#1C1917] bg-[#1C1917] text-white shadow-xs'
                                    : 'border-[#E6DDD0] bg-[#FCF9F4] text-[#1C1917] hover:border-[#C9B9A3] hover:bg-white'
                                }`}
                              >
                                <div className="flex min-w-0 items-center gap-2">
                                  <span
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[10px] font-bold ${
                                      isSelected
                                        ? 'bg-[#D94826] text-white'
                                        : 'bg-white text-[#57534E]'
                                    }`}
                                  >
                                    {idea.no}
                                  </span>
                                  <span className="truncate text-xs font-semibold">
                                    {idea.title}
                                  </span>
                                  {idea.isTop3 && (
                                    <Star className="h-3.5 w-3.5 shrink-0 fill-current text-[#D97706]" />
                                  )}
                                </div>
                                <span
                                  className={`shrink-0 font-mono text-[11px] font-bold ${
                                    isSelected ? 'text-[#FCA58E]' : 'text-[#57534E]'
                                  }`}
                                >
                                  F{idea.feasibility}·I{idea.impact}
                                </span>
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT: STICKY LIVE INSPECTOR CARD (4 cols) */}
          <div className="lg:col-span-4">
            {selectedIdea ? (
              <div className="warm-card rounded-2xl p-5 sm:rounded-3xl sm:p-6 lg:sticky lg:top-20">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold tracking-wider text-[#78716C] uppercase">
                    Inspektor Ide #{String(selectedIdea.no).padStart(2, '0')}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${selectedQuadrant.badgeClass}`}
                  >
                    {selectedQuadrant.code} · {selectedQuadrant.shortName}
                  </span>
                </div>

                <h3 className="font-display mt-2.5 text-lg leading-snug font-extrabold text-[#1C1917] sm:mt-3 sm:text-xl">
                  {selectedIdea.title}
                </h3>

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span
                    className="inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 font-mono text-[11px] font-bold"
                    style={{
                      color: selectedScamper.color,
                      backgroundColor: selectedScamper.bg,
                      borderColor: selectedScamper.border,
                    }}
                  >
                    {selectedScamper.code} · {selectedScamper.name}
                  </span>
                  <span className="rounded-lg bg-[#1C1917] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                    Total {selectedIdea.feasibility + selectedIdea.impact}/10
                  </span>
                  {selectedIdea.isTop3 && (
                    <span className="inline-flex items-center gap-1 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-bold text-[#B45309]">
                      <Star className="h-3 w-3 fill-current" />
                      Top 3 Terpilih
                    </span>
                  )}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#57534E]">
                  {selectedIdea.description}
                </p>

                {/* Live Interactive Score Steppers (comfortable touch targets on mobile) */}
                <div className="mt-4 space-y-3 rounded-2xl border border-[#E6DDD0] bg-[#FAF6F0] p-3.5">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-bold text-[#1C1917]">
                        Feasibility (Kelayakan)
                      </span>
                      <span className="font-mono font-bold text-[#D94826]">
                        {selectedIdea.feasibility} / 5
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <button
                          key={`f-${val}`}
                          type="button"
                          onClick={() =>
                            onUpdateScores(selectedIdea.id, val, selectedIdea.impact)
                          }
                          className={`rounded-lg py-2 font-mono text-xs font-bold transition sm:py-1.5 ${
                            selectedIdea.feasibility === val
                              ? 'bg-[#D94826] text-white shadow-xs'
                              : 'border border-[#E2D8C8] bg-white text-[#57534E] hover:border-[#D94826]'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-bold text-[#1C1917]">
                        Impact (Dampak bagi Ibnu)
                      </span>
                      <span className="font-mono font-bold text-[#15803D]">
                        {selectedIdea.impact} / 5
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <button
                          key={`i-${val}`}
                          type="button"
                          onClick={() =>
                            onUpdateScores(
                              selectedIdea.id,
                              selectedIdea.feasibility,
                              val
                            )
                          }
                          className={`rounded-lg py-2 font-mono text-xs font-bold transition sm:py-1.5 ${
                            selectedIdea.impact === val
                              ? 'bg-[#15803D] text-white shadow-xs'
                              : 'border border-[#E2D8C8] bg-white text-[#57534E] hover:border-[#15803D]'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Penjual & Pembeli Value */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-start gap-2 rounded-xl border border-[#EFE7DB] bg-white p-2.5 text-xs">
                    <Store className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]" />
                    <div>
                      <span className="font-bold text-[#78716C]">Manfaat Penjual: </span>
                      <span className="text-[#292524]">{selectedIdea.penjualBenefit}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 rounded-xl border border-[#D1FAE5] bg-[#ECFDF3]/50 p-2.5 text-xs">
                    <ShoppingBag className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                    <div>
                      <span className="font-bold text-[#15803D]">Manfaat Pembeli: </span>
                      <span className="text-[#1C1917]">{selectedIdea.pembeliBenefit}</span>
                    </div>
                  </div>
                </div>

                {/* Inspector Actions */}
                <div className="no-print mt-4 space-y-2 border-t border-[#EFE7DB] pt-4">
                  <button
                    type="button"
                    onClick={() => onToggleTop3(selectedIdea.id)}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                      selectedIdea.isTop3
                        ? 'border border-[#A7F3D0] bg-[#ECFDF3] text-[#15803D] hover:bg-[#DCFCE7]'
                        : 'bg-[#1C1917] text-white hover:bg-[#292524]'
                    }`}
                  >
                    {selectedIdea.isTop3 ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Masuk Konsep Terpilih (Klik lepas)</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 text-[#FBBF24]" />
                        <span>Tandai sebagai Konsep Terpilih</span>
                      </>
                    )}
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onEditIdea(selectedIdea)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DFD5C6] bg-white px-3 py-2.5 text-xs font-semibold text-[#292524] transition hover:bg-[#FAF6F0] sm:py-2"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit Detail</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteIdea(selectedIdea.id)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#FECDD3] bg-[#FFF1F2] px-3 py-2.5 text-xs font-semibold text-[#BE123C] transition hover:bg-[#FFE4E6] sm:py-2"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Hapus Ide</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="warm-card rounded-3xl p-6 text-center text-sm text-[#78716C]">
                Pilih satu ide di matriks untuk melihat detailnya.
              </div>
            )}
          </div>
        </div>

        {/* 4-Column Quadrant Strategy Guide */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-4">
          {(['I', 'II', 'III', 'IV']).map((qId) => {
            const q = QUADRANTS[qId];
            return (
              <div
                key={qId}
                className="warm-card rounded-2xl p-4"
                style={{ borderLeft: `4px solid ${q.color}` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[11px] font-bold"
                    style={{ color: q.color }}
                  >
                    {q.code}
                  </span>
                  <span
                    className="rounded-md px-2 py-0.5 font-mono text-[11px] font-bold"
                    style={{ backgroundColor: q.bg, color: q.color }}
                  >
                    {quadrantCounts[qId]} ide
                  </span>
                </div>
                <h4 className="font-display mt-1 text-sm font-bold text-[#1C1917]">
                  {q.name}
                </h4>
                <p className="mt-0.5 font-mono text-[10px] text-[#78716C]">
                  {q.criteria}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                  {q.action}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
