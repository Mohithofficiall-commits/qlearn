import { Link } from 'react-router-dom';
import { AtomLogo } from './Navbar';

export default function Footer() {
  return (
    <footer
      className="py-4 mt-auto"
      style={{
        background: '#FAF9FF',
        borderTop: '1px solid var(--border-lavender)',
      }}
    >
      <div className="container" style={{ maxWidth: '1280px' }}>
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-2">
            <AtomLogo size={26} />
            <span className="fw-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-navy)' }}>
              QLearn
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>
              • AI-Powered Quantum Algorithm Learning Platform
            </span>
          </div>
          <div className="d-flex flex-wrap gap-3" style={{ fontSize: '0.86rem', color: 'var(--text-slate)' }}>
            <Link to="/learn" className="text-decoration-none">Learn</Link>
            <Link to="/algorithms" className="text-decoration-none">Algorithms</Link>
            <Link to="/simulate" className="text-decoration-none">Simulator</Link>
            <Link to="/ai-tutor" className="text-decoration-none">AI Tutor</Link>
            <Link to="/practice" className="text-decoration-none">Practice</Link>
            <Link to="/progress" className="text-decoration-none">Progress</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
