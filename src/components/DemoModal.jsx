import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Sparkles, Cpu, Bot, BarChart3, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DEMO_STEPS = [
  {
    icon: Sparkles,
    color: '#743BFF',
    bg: '#EFEAFF',
    title: '1. Guided Curriculum',
    desc: 'Start with qubits and superposition, then progress to Deutsch, Grover, QFT, and Shor’s algorithm.',
  },
  {
    icon: Cpu,
    color: '#318BFF',
    bg: '#E6F3FF',
    title: '2. Real-Time Quantum Simulator',
    desc: 'Drag and place H, X, Y, Z, and CNOT gates to inspect live statevectors, Bloch spheres, and measurement histograms.',
  },
  {
    icon: Bot,
    color: '#743BFF',
    bg: '#EFEAFF',
    title: '3. Interactive AI Quantum Tutor',
    desc: 'Ask questions anytime — get intuition, step-by-step math breakdowns, and circuit debugging hints.',
  },
  {
    icon: BarChart3,
    color: '#10B981',
    bg: '#D1FAE5',
    title: '4. Practice & Track Mastery',
    desc: 'Test your knowledge with interactive quizzes and watch your skill metrics grow on the Progress Dashboard.',
  },
];

export default function DemoModal({ isOpen, onClose }) {
  const navigate = useNavigate();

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
            background: 'rgba(17, 21, 46, 0.52)',
            backdropFilter: 'blur(6px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '680px',
              background: '#FFFFFF',
              borderRadius: '22px',
              border: '1px solid var(--border-lavender)',
              boxShadow: '0 28px 64px -12px rgba(17, 21, 46, 0.28)',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div
              className="d-flex align-items-center justify-content-between px-4 py-3"
              style={{
                background: 'linear-gradient(135deg, #F6F4FF 0%, #EEF5FF 100%)',
                borderBottom: '1px solid var(--border-lavender)',
              }}
            >
              <div className="d-flex align-items-center gap-2">
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle"
                  style={{ width: 34, height: 34, background: 'var(--gradient-pill)', color: '#fff' }}
                >
                  <Play size={16} fill="#fff" />
                </div>
                <div>
                  <h5 className="mb-0 fw-bold" style={{ fontSize: '1.05rem' }}>
                    QLearn Interactive Platform Walkthrough
                  </h5>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-slate)' }}>
                    See how AI-powered quantum learning works in 4 steps
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="qlearn-icon-btn"
                aria-label="Close demo modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-4">
              <div className="row g-3">
                {DEMO_STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div className="col-md-6" key={step.title}>
                      <div
                        className="p-3 rounded-4 h-100"
                        style={{
                          background: '#FAF9FF',
                          border: '1px solid rgba(116, 59, 255, 0.1)',
                        }}
                      >
                        <div
                          className="d-inline-flex align-items-center justify-content-center rounded-3 mb-2"
                          style={{ width: 38, height: 38, background: step.bg, color: step.color }}
                        >
                          <Icon size={20} />
                        </div>
                        <h6 className="fw-bold mb-1" style={{ fontSize: '0.94rem' }}>
                          {step.title}
                        </h6>
                        <p className="mb-0" style={{ fontSize: '0.83rem', color: 'var(--text-slate)', lineHeight: 1.5 }}>
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-4 pt-3 border-top">
                <span style={{ fontSize: '0.84rem', color: 'var(--text-slate)' }}>
                  Ready to experiment with a live 2-qubit Bell State?
                </span>
                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="qlearn-btn-secondary py-2 px-3"
                    style={{ fontSize: '0.88rem' }}
                    onClick={() => {
                      onClose();
                      navigate('/learn');
                    }}
                  >
                    Browse Lessons
                  </button>
                  <button
                    type="button"
                    className="qlearn-btn-primary py-2 px-3"
                    style={{ fontSize: '0.88rem' }}
                    onClick={() => {
                      onClose();
                      navigate('/simulate');
                    }}
                  >
                    Launch Simulator <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
