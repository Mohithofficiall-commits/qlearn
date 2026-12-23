import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './QuantumHeroIllustration.css';

export default function QuantumHeroIllustration() {
  const navigate = useNavigate();

  return (
    <div className="qhero-scene" aria-label="Interactive quantum computing illustration">
      <div className="qhero-glow-orb" />
      <div className="qhero-desk-shadow" />

      {/* Minimalist Decorative Plant */}
      <div className="qhero-plant" aria-hidden="true">
        <svg width="74" height="96" viewBox="0 0 74 96" fill="none">
          <path d="M36 52 C32 32, 14 26, 12 14 C24 16, 35 28, 37 52 Z" fill="#86EFAC" opacity="0.7" />
          <path d="M37 52 C41 28, 58 22, 62 10 C49 14, 40 28, 38 52 Z" fill="#4ADE80" opacity="0.75" />
          <path d="M37 54 C35 30, 36 14, 38 4 C42 16, 42 32, 39 54 Z" fill="#22C55E" opacity="0.65" />
          <path d="M22 54 L52 54 L47 86 C46.5 89, 27.5 89, 27 86 Z" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Stacked Quantum Computing Books */}
      <motion.div
        className="qhero-books"
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <div className="qhero-book qhero-book-1">Quantum Computing</div>
        <div className="qhero-book qhero-book-2">▸ Algorithms</div>
        <div className="qhero-book qhero-book-3">Qiskit / Cirq</div>
      </motion.div>

      {/* Centerpiece Laptop with Bloch Sphere & Circuit */}
      <motion.div
        className="qhero-laptop-wrap"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.1 }}
      >
        <div className="qhero-laptop-lid">
          <div className="qhero-laptop-screen">
            <div className="qhero-screen-grid" />

            {/* Bloch Sphere SVG */}
            <div style={{ position: 'relative', zIndex: 2, width: '166px', height: '190px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="166" height="190" viewBox="0 0 166 190" fill="none">
                <defs>
                  <radialGradient id="blochSphereGlow" cx="42%" cy="38%" r="58%">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.65" />
                    <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.15" />
                  </radialGradient>
                  <filter id="neonDot" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* |0> and |1> labels */}
                <text x="83" y="18" textAnchor="middle" fill="#E9D5FF" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                  |0⟩
                </text>
                <text x="83" y="182" textAnchor="middle" fill="#BAE6FD" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                  |1⟩
                </text>

                {/* Outer glowing sphere */}
                <circle cx="83" cy="95" r="62" fill="url(#blochSphereGlow)" stroke="rgba(167,139,250,0.65)" strokeWidth="1.5" />
                {/* Equator & meridian ellipses */}
                <ellipse cx="83" cy="95" rx="62" ry="20" stroke="rgba(147,197,253,0.45)" strokeWidth="1.2" strokeDasharray="4 3" />
                <ellipse cx="83" cy="95" rx="22" ry="62" stroke="rgba(196,181,253,0.38)" strokeWidth="1.1" />
                {/* Vertical & Horizontal axes */}
                <line x1="83" y1="26" x2="83" y2="164" stroke="rgba(255,255,255,0.45)" strokeWidth="1.1" />
                <line x1="15" y1="95" x2="151" y2="95" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

                {/* Animated State Vector */}
                <motion.g
                  animate={{ rotate: [0, 8, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: '83px 95px' }}
                >
                  <line x1="83" y1="95" x2="122" y2="56" stroke="#F472B6" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="83" cy="95" r="4" fill="#FFFFFF" filter="url(#neonDot)" />
                  <circle cx="122" cy="56" r="5" fill="#F472B6" filter="url(#neonDot)" />
                </motion.g>
              </svg>
            </div>

            {/* Quantum Circuit Overlay Card */}
            <div className="qhero-circuit-card">
              <svg width="122" height="68" viewBox="0 0 122 68" fill="none">
                {/* Qubit Wires */}
                <line x1="4" y1="20" x2="118" y2="20" stroke="rgba(196,181,253,0.6)" strokeWidth="1.5" />
                <line x1="4" y1="50" x2="118" y2="50" stroke="rgba(147,197,253,0.6)" strokeWidth="1.5" />

                {/* H Gate */}
                <rect x="14" y="8" width="24" height="24" rx="5" fill="rgba(116,59,255,0.4)" stroke="#C4B5FD" strokeWidth="1.4" />
                <text x="26" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">H</text>

                {/* CNOT Control & Target */}
                <line x1="60" y1="20" x2="60" y2="50" stroke="#93C5FD" strokeWidth="1.8" />
                <circle cx="60" cy="20" r="4.5" fill="#C4B5FD" />
                <circle cx="60" cy="50" r="8" fill="rgba(49,139,255,0.28)" stroke="#93C5FD" strokeWidth="1.5" />
                <line x1="55" y1="50" x2="65" y2="50" stroke="#FFFFFF" strokeWidth="1.4" />
                <line x1="60" y1="45" x2="60" y2="55" stroke="#FFFFFF" strokeWidth="1.4" />

                {/* X Gate */}
                <rect x="84" y="8" width="24" height="24" rx="5" fill="rgba(49,139,255,0.38)" stroke="#93C5FD" strokeWidth="1.4" />
                <text x="96" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">X</text>
              </svg>
            </div>
          </div>
        </div>
        <div className="qhero-laptop-base">
          <div className="qhero-laptop-notch" />
        </div>
      </motion.div>

      {/* Floating Quantum Chip */}
      <motion.div
        className="qhero-chip"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        onClick={() => navigate('/simulate')}
        style={{ cursor: 'pointer' }}
        title="Open Quantum Circuit Simulator"
      >
        <div className="qhero-chip-pins" />
        <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
          <ellipse cx="20" cy="20" rx="14" ry="6" transform="rotate(30 20 20)" stroke="#E9D5FF" strokeWidth="2.2" />
          <ellipse cx="20" cy="20" rx="14" ry="6" transform="rotate(-30 20 20)" stroke="#93C5FD" strokeWidth="2.2" />
          <circle cx="20" cy="20" r="3" fill="#FFFFFF" />
        </svg>
      </motion.div>

      {/* Floating AI Assistant Robot + Badge */}
      <motion.div
        className="qhero-robot-wrap"
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        onClick={() => navigate('/ai-tutor')}
        title="Chat with AI Quantum Tutor"
      >
        <div className="qhero-ai-badge">
          <div className="qhero-ai-badge-title">AI Tutor</div>
          <div className="qhero-ai-badge-sub">Ask • Learn • Solve</div>
        </div>
        <div className="qhero-robot-head">
          <div className="qhero-robot-antenna" />
          <div className="qhero-robot-visor">
            <motion.div
              className="qhero-robot-eye"
              animate={{ scaleY: [1, 0.15, 1] }}
              transition={{ duration: 3.8, repeat: Infinity, repeatDelay: 2.5 }}
            />
            <motion.div
              className="qhero-robot-eye"
              animate={{ scaleY: [1, 0.15, 1] }}
              transition={{ duration: 3.8, repeat: Infinity, repeatDelay: 2.5 }}
            />
          </div>
        </div>
        <div className="qhero-robot-body" />
      </motion.div>
    </div>
  );
}
