import React, { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import HeroBento from './components/HeroBento';
import ScamperExplorer from './components/ScamperExplorer';
import PriorityMatrix from './components/PriorityMatrix';
import ScoringTable from './components/ScoringTable';
import TopConcepts from './components/TopConcepts';
import ReflectionSection from './components/ReflectionSection';
import IdeaModal from './components/IdeaModal';
import {
  INITIAL_MATRIX_IDEAS,
  QUADRANTS,
  computeQuadrant,
} from './data/lkpdData';

const STORAGE_KEY = 'gepreklab_lkpd_matrix_v1';
const SECTION_IDS = ['ringkasan', 'scamper', 'matriks', 'tabel', 'konsep', 'refleksi'];

function loadSavedIdeas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_MATRIX_IDEAS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_MATRIX_IDEAS;
  } catch {
    return INITIAL_MATRIX_IDEAS;
  }
}

export default function App() {
  const [ideas, setIdeas] = useState(loadSavedIdeas);
  const [selectedId, setSelectedId] = useState(() => loadSavedIdeas()[0]?.id || null);
  const [activeSection, setActiveSection] = useState('ringkasan');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingIdea, setEditingIdea] = useState(null);
  const [toast, setToast] = useState(null);

  const isModified = useMemo(() => {
    return JSON.stringify(ideas) !== JSON.stringify(INITIAL_MATRIX_IDEAS);
  }, [ideas]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
    } catch {
      // Ignore storage quota errors
    }
  }, [ideas]);

  // Track active section in sticky horizontal dock
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.1, 0.3, 0.5] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__geprekToastTimer);
    window.__geprekToastTimer = window.setTimeout(() => setToast(null), 2800);
  };

  const stats = useMemo(() => {
    const total = ideas.length;
    const quadrantCounts = { I: 0, II: 0, III: 0, IV: 0 };
    let sumF = 0;
    let sumI = 0;
    let top3Count = 0;

    ideas.forEach((it) => {
      sumF += it.feasibility;
      sumI += it.impact;
      if (it.isTop3) top3Count += 1;
      quadrantCounts[computeQuadrant(it.feasibility, it.impact)] += 1;
    });

    return {
      total,
      top3Count,
      quadrantCounts,
      avgFeasibility: total ? (sumF / total).toFixed(1) : '0.0',
      avgImpact: total ? (sumI / total).toFixed(1) : '0.0',
    };
  }, [ideas]);

  const handleUpdateScores = (id, feasibility, impact) => {
    setIdeas((prev) =>
      prev.map((it) => (it.id === id ? { ...it, feasibility, impact } : it))
    );
    const q = QUADRANTS[computeQuadrant(feasibility, impact)];
    showToast(`Skor diperbarui (F:${feasibility}, I:${impact}) → ${q.code}`);
  };

  const handleToggleTop3 = (id) => {
    setIdeas((prev) =>
      prev.map((it) => (it.id === id ? { ...it, isTop3: !it.isTop3 } : it))
    );
  };

  const handleOpenAdd = () => {
    setEditingIdea(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (idea) => {
    setEditingIdea(idea);
    setModalOpen(true);
  };

  const handleSaveIdea = (data) => {
    if (editingIdea) {
      setIdeas((prev) =>
        prev.map((it) => (it.id === editingIdea.id ? { ...it, ...data } : it))
      );
      setSelectedId(editingIdea.id);
      showToast(`Ide "${data.title}" berhasil diperbarui.`);
    } else {
      const nextNo = ideas.reduce((max, it) => Math.max(max, it.no), 0) + 1;
      const newIdea = {
        ...data,
        id: `idea-custom-${Date.now()}`,
        no: nextNo,
      };
      setIdeas((prev) => [...prev, newIdea]);
      setSelectedId(newIdea.id);
      showToast(`Ide baru "${data.title}" ditambahkan ke Matriks.`);
    }
    setModalOpen(false);
    setEditingIdea(null);
  };

  const handleDeleteIdea = (id) => {
    const target = ideas.find((it) => it.id === id);
    if (!target) return;
    if (ideas.length <= 1) {
      showToast('Minimal harus ada 1 ide di dalam matriks.');
      return;
    }
    const next = ideas.filter((it) => it.id !== id);
    setIdeas(next);
    if (selectedId === id) {
      setSelectedId(next[0]?.id || null);
    }
    showToast(`Ide "${target.title}" dihapus.`);
  };

  const handleReset = () => {
    setIdeas(INITIAL_MATRIX_IDEAS);
    setSelectedId(INITIAL_MATRIX_IDEAS[0].id);
    localStorage.removeItem(STORAGE_KEY);
    showToast('Data dikembalikan ke data asli LKPD XI PPLG 3.');
  };

  const handleFocusOnMatrix = (ideaId) => {
    if (ideas.some((it) => it.id === ideaId)) {
      setSelectedId(ideaId);
    }
    const el = document.getElementById('matriks');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleExportCSV = () => {
    const headers = [
      'No',
      'Nama Ide',
      'Teknik SCAMPER',
      'Feasibility (1-5)',
      'Impact (1-5)',
      'Total Skor',
      'Kuadran',
      'Konsep Terpilih',
      'Deskripsi',
      'Manfaat Penjual',
      'Manfaat Pembeli',
    ];
    const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = ideas.map((it) => {
      const q = computeQuadrant(it.feasibility, it.impact);
      return [
        it.no,
        it.title,
        it.scamper,
        it.feasibility,
        it.impact,
        it.feasibility + it.impact,
        `Kuadran ${q} (${QUADRANTS[q].name})`,
        it.isTop3 ? 'Ya' : 'Tidak',
        it.description,
        it.penjualBenefit,
        it.pembeliBenefit,
      ]
        .map(escapeCell)
        .join(',');
    });
    const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'matriks-prioritas-lkpd-xi-pplg-3.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('File CSV Matriks Prioritas berhasil diunduh.');
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1C1917]">
      <Navbar
        activeSection={activeSection}
        totalIdeas={ideas.length}
        isModified={isModified}
        onAddIdea={handleOpenAdd}
        onExportCSV={handleExportCSV}
        onReset={handleReset}
      />

      <main>
        <HeroBento stats={stats} onAddIdea={handleOpenAdd} />
        <ScamperExplorer onJumpToMatrixIdea={handleFocusOnMatrix} />
        <PriorityMatrix
          ideas={ideas}
          selectedId={selectedId}
          onSelectIdea={setSelectedId}
          onUpdateScores={handleUpdateScores}
          onToggleTop3={handleToggleTop3}
          onEditIdea={handleOpenEdit}
          onDeleteIdea={handleDeleteIdea}
        />
        <ScoringTable
          ideas={ideas}
          selectedId={selectedId}
          onFocusOnMatrix={handleFocusOnMatrix}
          onEditIdea={handleOpenEdit}
          onDeleteIdea={handleDeleteIdea}
          onToggleTop3={handleToggleTop3}
          onAddIdea={handleOpenAdd}
        />
        <TopConcepts ideas={ideas} onFocusOnMatrix={handleFocusOnMatrix} />
        <ReflectionSection />
      </main>

      <IdeaModal
        isOpen={modalOpen}
        initialIdea={editingIdea}
        onClose={() => {
          setModalOpen(false);
          setEditingIdea(null);
        }}
        onSave={handleSaveIdea}
      />

      {/* Toast Notification (centered bottom on phones, right-aligned on sm+) */}
      {toast && (
        <div
          role="status"
          className="no-print fixed right-3.5 bottom-4 left-3.5 z-50 rounded-2xl border border-[#44403C] bg-[#1C1917] px-4 py-3 text-center text-xs font-semibold text-[#FAF6F0] shadow-xl sm:right-5 sm:bottom-5 sm:left-auto sm:text-left"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
