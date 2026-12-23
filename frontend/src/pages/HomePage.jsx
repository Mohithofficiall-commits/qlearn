import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  PlayCircle,
  Bot,
  Laptop,
  Layers,
  BarChart3,
  Activity,
  Search,
  Lock,
  AudioWaveform,
} from 'lucide-react';
import QuantumHeroIllustration from '../components/QuantumHeroIllustration';
import { AtomLogo } from '../components/Navbar';
import { ALGORITHMS } from '../data/algorithms';
import './HomePage.css';

const FEATURES = [
  {
    title: 'AI Learning Tutor',
    desc: 'Personalized guidance, explanations, and hints',
    icon: Bot,
    bg: '#EFEAFF',
    color: '#743BFF',
    to: '/ai-tutor',
  },
  {
    title: 'Interactive Simulator',
    desc: 'Run quantum circuits and see real-time results',
    icon: Laptop,
    bg: '#E6F3FF',
    color: '#318BFF',
    to: '/simulate',
  },
  {
    title: 'Algorithm Playground',
    desc: 'Learn and build key quantum algorithms',
    icon: Layers,
    bg: '#EDE9FE',
    color: '#6366F1',
    to: '/algorithms',
  },
  {
    title: 'Practice & Evaluate',
    desc: 'Solve challenges and track your progress',
    icon: BarChart3,
    bg: '#F3E8FF',
    color: '#8B5CF6',
    to: '/practice',
  },
];

const POPULAR_IDS = ['deutsch', 'grover', 'shor', 'qft'];

function getAlgoIcon(iconType) {
  switch (iconType) {
    case 'search':
      return Search;
    case 'lock':
      return Lock;
    case 'wave':
      return AudioWaveform;
    case 'waveform':
    default:
      return Activity;
  }
}

export default function HomePage({ onOpenDemo }) {
  const navigate = useNavigate();
  const popularAlgos = POPULAR_IDS.map((id) => ALGORITHMS.find((a) => a.id === id)).filter(Boolean);

  return (
    <div>
      {/* Hero Section */}
      <section className="qhome-hero">
        <div className="qhome-container">
          <div className="row align-items-center g-4">
            {/* Left Content */}
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <div className="qhome-badge">
                  <Sparkles size={15} color="#743BFF" />
                  <span>AI-Based &bull; Interactive &bull; Hands-on</span>
                </div>

                <h1 className="qhome-h1">
                  Learn <span className="text-gradient-purple">Quantum</span>
                  <br />
                  Algorithms Interactively
                  <br />
                  with <span className="text-gradient-blue">AI</span>
                </h1>

                <p className="qhome-subtitle">
                  A personalized learning platform to explore, understand, and experiment with quantum algorithms —
                  powered by AI guidance, interactive simulations, and real-time feedback.
                </p>

                <div className="d-flex flex-wrap align-items-center gap-3">
                  <button
                    type="button"
                    className="qlearn-btn-primary"
                    onClick={() => navigate('/learn')}
                  >
                    Start Learning
                    <ArrowRight size={18} />
                  </button>

                  <button
                    type="button"
                    className="qlearn-btn-secondary"
                    onClick={onOpenDemo}
                  >
                    <PlayCircle size={19} />
                    Watch Demo
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Right Illustration */}
            <div className="col-lg-6">
              <QuantumHeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features Section */}
      <section className="qhome-features-section">
        <div className="qhome-container">
          <div className="row g-3">
            {FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div className="col-sm-6 col-xl-3" key={feat.title}>
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + idx * 0.07 }}
                    className="qhome-feature-card"
                    onClick={() => navigate(feat.to)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && navigate(feat.to)}
                  >
                    <div
                      className="qhome-feature-icon"
                      style={{ background: feat.bg, color: feat.color }}
                    >
                      <Icon size={24} strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="qhome-feature-title">{feat.title}</h3>
                      <p className="qhome-feature-desc">{feat.desc}</p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Quantum Algorithms Section */}
      <section className="qhome-algos-section">
        <div className="qhome-container">
          <div className="qhome-section-header">
            <h2 className="qhome-section-title">
              <AtomLogo size={26} />
              Popular Quantum Algorithms
            </h2>
            <button
              type="button"
              className="btn btn-link p-0 text-decoration-none qhome-view-all"
              onClick={() => navigate('/algorithms')}
            >
              View All <ArrowRight size={17} />
            </button>
          </div>

          <div className="row g-3">
            {popularAlgos.map((algo, idx) => {
              const Icon = getAlgoIcon(algo.iconType);
              return (
                <div className="col-sm-6 col-xl-3" key={algo.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.18 + idx * 0.06 }}
                    className="qhome-algo-card"
                    onClick={() => navigate(`/algorithms/${algo.id}`)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && navigate(`/algorithms/${algo.id}`)}
                  >
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="qhome-algo-icon-box"
                        style={{ background: algo.iconBg, color: algo.iconColor }}
                      >
                        <Icon size={24} strokeWidth={2} />
                      </div>
                      <div className="qhome-algo-name">{algo.shortName}</div>
                    </div>
                    <ArrowRight size={18} className="qhome-algo-arrow" />
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
