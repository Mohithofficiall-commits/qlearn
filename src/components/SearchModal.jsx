import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, BookOpen, Cpu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ALGORITHMS } from '../data/algorithms';
import { LEARNING_MODULES } from '../data/learningModules';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const algos = ALGORITHMS.filter(
      (a) =>
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.tagline.toLowerCase().includes(q)
    ).map((a) => ({
      id: a.id,
      title: a.name,
      subtitle: `${a.difficulty} • ${a.category}`,
      type: 'Algorithm',
      to: `/algorithms/${a.id}`,
    }));

    const modules = LEARNING_MODULES.filter(
      (m) =>
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.level.toLowerCase().includes(q)
    ).map((m) => ({
      id: m.id,
      title: m.title,
      subtitle: `${m.level} • ${m.lessonsCount} lessons`,
      type: 'Module',
      to: '/learn',
    }));

    return [...algos, ...modules].slice(0, 8);
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(17, 21, 46, 0.45)',
            backdropFilter: 'blur(5px)',
            zIndex: 2100,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '5rem 1rem 1rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '580px',
              background: '#FFFFFF',
              borderRadius: '18px',
              border: '1px solid var(--border-lavender)',
              boxShadow: '0 24px 54px -10px rgba(17, 21, 46, 0.25)',
              overflow: 'hidden',
            }}
          >
            <div className="d-flex align-items-center gap-2 px-3 py-3 border-bottom">
              <Search size={19} color="#743BFF" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search quantum algorithms, modules, or concepts (e.g. Grover, QFT)..."
                className="form-control border-0 shadow-none p-0"
                style={{ fontSize: '0.96rem', color: 'var(--text-navy)' }}
              />
              <button type="button" className="qlearn-icon-btn" onClick={onClose} aria-label="Close search">
                <X size={18} />
              </button>
            </div>

            <div className="p-2" style={{ maxHeight: '360px', overflowY: 'auto' }}>
              {results.length === 0 ? (
                <div className="text-center py-4" style={{ color: 'var(--text-slate)', fontSize: '0.9rem' }}>
                  No matching algorithms or lessons found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                results.map((item) => (
                  <button
                    key={`${item.type}-${item.id}`}
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(item.to);
                    }}
                    className="w-100 border-0 bg-transparent text-start d-flex align-items-center justify-content-between p-2 rounded-3"
                    style={{ transition: 'background 0.15s ease' }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = '#F6F4FF')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="d-flex align-items-center justify-content-center rounded-3"
                        style={{
                          width: 36,
                          height: 36,
                          background: item.type === 'Algorithm' ? '#EFEAFF' : '#E6F3FF',
                          color: item.type === 'Algorithm' ? '#743BFF' : '#318BFF',
                        }}
                      >
                        {item.type === 'Algorithm' ? <Cpu size={18} /> : <BookOpen size={18} />}
                      </div>
                      <div>
                        <div className="fw-semibold" style={{ fontSize: '0.92rem', color: 'var(--text-navy)' }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-slate)' }}>{item.subtitle}</div>
                      </div>
                    </div>
                    <ArrowRight size={16} color="#743BFF" />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
