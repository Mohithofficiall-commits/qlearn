import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Cpu, Bot, Copy, Check, Clock, Layers, Zap } from 'lucide-react';
import { ALGORITHMS } from '../data/algorithms';

export default function AlgorithmDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const algo = ALGORITHMS.find((a) => a.id === id) || ALGORITHMS[0];

  const handleCopy = () => {
    navigator.clipboard?.writeText(algo.qiskitCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="qlearn-page-wrapper">
      <div className="container" style={{ maxWidth: '1120px' }}>
        <button
          type="button"
          className="btn btn-link text-decoration-none p-0 mb-3 d-inline-flex align-items-center gap-2 fw-semibold"
          style={{ color: '#743BFF' }}
          onClick={() => navigate('/algorithms')}
        >
          <ArrowLeft size={17} /> Back to Algorithm Library
        </button>

        {/* Overview Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="qlearn-card p-4 mb-4"
          style={{ background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F2FF 100%)' }}
        >
          <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
            <span className="badge rounded-pill px-3 py-1" style={{ background: '#EFEAFF', color: '#743BFF' }}>
              {algo.category}
            </span>
            <span className="badge rounded-pill px-3 py-1" style={{ background: '#E6F3FF', color: '#318BFF' }}>
              {algo.difficulty}
            </span>
            <span className="d-inline-flex align-items-center gap-1 ms-1" style={{ fontSize: '0.83rem', color: 'var(--text-slate)' }}>
              <Clock size={14} /> {algo.duration} &bull; {algo.qubits} Qubits
            </span>
          </div>

          <h1 className="fw-bold mb-2" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>
            {algo.name}
          </h1>
          <p className="mb-4" style={{ fontSize: '1rem', color: 'var(--text-slate)', maxWidth: '780px', lineHeight: 1.6 }}>
            {algo.summary}
          </p>

          <div className="row g-3 mb-4">
            <div className="col-sm-6">
              <div className="p-3 rounded-4 bg-white border" style={{ borderColor: 'var(--border-lavender)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>CLASSICAL COMPLEXITY</div>
                <div className="fw-bold mt-1" style={{ fontSize: '1.05rem', color: 'var(--text-navy)' }}>
                  {algo.classicalComplexity}
                </div>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="p-3 rounded-4 bg-white border" style={{ borderColor: 'rgba(116,59,255,0.28)' }}>
                <div style={{ fontSize: '0.78rem', color: '#743BFF', fontWeight: 700 }}>QUANTUM COMPLEXITY</div>
                <div className="fw-bold mt-1 d-flex align-items-center gap-2" style={{ fontSize: '1.05rem', color: '#743BFF' }}>
                  <Zap size={17} /> {algo.quantumComplexity}
                </div>
              </div>
            </div>
          </div>

          <div className="d-flex flex-wrap gap-3">
            <button
              type="button"
              className="qlearn-btn-primary"
              onClick={() => navigate(`/simulate?preset=${algo.id}`)}
            >
              <Cpu size={18} /> Load Circuit in Simulator
            </button>
            <button
              type="button"
              className="qlearn-btn-secondary"
              onClick={() => navigate(`/ai-tutor?topic=${encodeURIComponent(algo.name)}`)}
            >
              <Bot size={18} /> Ask AI Tutor About This
            </button>
          </div>
        </motion.div>

        <div className="row g-4">
          {/* Step-by-Step Tutorial */}
          <div className="col-lg-7">
            <div className="qlearn-card p-4 h-100">
              <h4 className="fw-bold mb-3 d-flex align-items-center gap-2">
                <Layers size={20} color="#743BFF" /> Step-by-Step Quantum Walkthrough
              </h4>
              <div className="d-flex flex-column gap-3">
                {algo.steps.map((step, i) => (
                  <div
                    key={step.title}
                    className="p-3 rounded-4"
                    style={{ background: '#FAF9FF', border: '1px solid var(--border-lavender)' }}
                  >
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-circle fw-bold text-white"
                        style={{ width: 24, height: 24, fontSize: '0.78rem', background: 'var(--gradient-pill)' }}
                      >
                        {i + 1}
                      </span>
                      <h6 className="fw-bold mb-0">{step.title}</h6>
                    </div>
                    <p className="mb-2" style={{ fontSize: '0.88rem', color: 'var(--text-slate)', lineHeight: 1.5 }}>
                      {step.description}
                    </p>
                    <div
                      className="px-3 py-2 rounded-3"
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid rgba(116,59,255,0.14)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.82rem',
                        color: '#743BFF',
                      }}
                    >
                      {step.formula}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Qiskit Code & Notes */}
          <div className="col-lg-5">
            <div className="qlearn-card p-4 h-100 d-flex flex-column">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h5 className="fw-bold mb-0">Qiskit Implementation</h5>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn btn-sm rounded-pill px-3 d-inline-flex align-items-center gap-1"
                  style={{ background: '#EFEAFF', color: '#743BFF', fontWeight: 600, fontSize: '0.8rem' }}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy Code'}
                </button>
              </div>
              <pre
                className="p-3 rounded-4 mb-3 flex-grow-1"
                style={{
                  background: '#131630',
                  color: '#E9D5FF',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  lineHeight: 1.6,
                  overflowX: 'auto',
                }}
              >
                <code>{algo.qiskitCode}</code>
              </pre>
              <div
                className="p-3 rounded-4"
                style={{ background: '#EEF5FF', border: '1px solid rgba(49,139,255,0.2)', fontSize: '0.84rem', color: 'var(--text-navy)' }}
              >
                <strong>Tip:</strong> Click <em>Load Circuit in Simulator</em> above to see how each gate transforms the statevector probabilities in real time!
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
