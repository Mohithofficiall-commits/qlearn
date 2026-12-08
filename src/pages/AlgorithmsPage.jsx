import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Activity, Lock, AudioWaveform, Sparkles, Cpu, Clock } from 'lucide-react';
import { ALGORITHMS } from '../data/algorithms';
import { AtomLogo } from '../components/Navbar';

function renderIcon(type) {
  switch (type) {
    case 'search':
      return <Search size={24} />;
    case 'lock':
      return <Lock size={24} />;
    case 'wave':
      return <AudioWaveform size={24} />;
    case 'sparkles':
      return <Sparkles size={24} />;
    case 'cpu':
      return <Cpu size={24} />;
    default:
      return <Activity size={24} />;
  }
}

export default function AlgorithmsPage() {
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const navigate = useNavigate();

  const filtered = ALGORITHMS.filter((algo) => {
    const matchesDiff = difficulty === 'All' || algo.difficulty === difficulty;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      algo.name.toLowerCase().includes(q) ||
      algo.tagline.toLowerCase().includes(q) ||
      algo.category.toLowerCase().includes(q);
    return matchesDiff && matchesQuery;
  });

  return (
    <div className="qlearn-page-wrapper">
      <div className="container" style={{ maxWidth: '1240px' }}>
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <AtomLogo size={28} />
              <h1 className="fw-bold mb-0" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)' }}>
                Quantum Algorithm <span className="text-gradient-purple">Library</span>
              </h1>
            </div>
            <p className="mb-0" style={{ color: 'var(--text-slate)' }}>
              Explore step-by-step interactive tutorials, complexity analysis, and live circuit presets.
            </p>
          </div>

          <div className="d-flex align-items-center bg-white rounded-pill px-3 py-2 border" style={{ borderColor: 'var(--border-lavender)', minWidth: '280px' }}>
            <Search size={17} color="#743BFF" className="me-2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter algorithms..."
              className="form-control border-0 shadow-none p-0"
              style={{ fontSize: '0.9rem' }}
            />
          </div>
        </div>

        {/* Difficulty Filters */}
        <div className="d-flex flex-wrap gap-2 mb-4">
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setDifficulty(lvl)}
              className="btn rounded-pill px-3 py-1 fw-semibold"
              style={{
                fontSize: '0.86rem',
                background: difficulty === lvl ? 'var(--gradient-pill)' : '#FFFFFF',
                color: difficulty === lvl ? '#FFFFFF' : 'var(--text-navy)',
                border: difficulty === lvl ? 'none' : '1px solid var(--border-lavender)',
              }}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="row g-4">
          {filtered.map((algo, idx) => (
            <div className="col-md-6 col-lg-4" key={algo.id}>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="qlearn-card p-4 h-100 d-flex flex-column"
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/algorithms/${algo.id}`)}
              >
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div
                    className="d-flex align-items-center justify-content-center rounded-4"
                    style={{ width: 52, height: 52, background: algo.iconBg, color: algo.iconColor }}
                  >
                    {renderIcon(algo.iconType)}
                  </div>
                  <span
                    className="badge rounded-pill px-3 py-1"
                    style={{
                      background: '#F6F4FF',
                      color: '#743BFF',
                      border: '1px solid rgba(116,59,255,0.14)',
                      fontSize: '0.76rem',
                    }}
                  >
                    {algo.difficulty}
                  </span>
                </div>

                <h3 className="fw-bold mb-2" style={{ fontSize: '1.15rem' }}>{algo.name}</h3>
                <p className="flex-grow-1" style={{ fontSize: '0.88rem', color: 'var(--text-slate)', lineHeight: 1.55 }}>
                  {algo.tagline}
                </p>

                <div className="d-flex align-items-center justify-content-between pt-3 border-top mt-2">
                  <div className="d-flex align-items-center gap-3" style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                    <span className="d-inline-flex align-items-center gap-1">
                      <Clock size={14} /> {algo.duration}
                    </span>
                    <span>{algo.qubits} Qubits</span>
                  </div>
                  <span className="fw-semibold d-inline-flex align-items-center gap-1" style={{ color: '#743BFF', fontSize: '0.88rem' }}>
                    Open Tutorial <ArrowRight size={15} />
                  </span>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
