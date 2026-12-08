import { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Search, Bell, User, Menu, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Learn', to: '/learn' },
  { label: 'Simulate', to: '/simulate' },
  { label: 'AI Tutor', to: '/ai-tutor' },
  { label: 'Practice', to: '/practice' },
  { label: 'Progress', to: '/progress' },
];

export function AtomLogo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="qAtomGrad1" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#743BFF" />
          <stop offset="100%" stopColor="#318BFF" />
        </linearGradient>
        <linearGradient id="qAtomGrad2" x1="40" y1="0" x2="0" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#318BFF" />
        </linearGradient>
      </defs>
      <ellipse cx="20" cy="20" rx="16" ry="7" transform="rotate(30 20 20)" stroke="url(#qAtomGrad1)" strokeWidth="2.3" />
      <ellipse cx="20" cy="20" rx="16" ry="7" transform="rotate(-30 20 20)" stroke="url(#qAtomGrad2)" strokeWidth="2.3" />
      <ellipse cx="20" cy="20" rx="16" ry="7" transform="rotate(90 20 20)" stroke="url(#qAtomGrad1)" strokeWidth="2.1" opacity="0.85" />
      <circle cx="20" cy="20" r="3.4" fill="url(#qAtomGrad1)" />
    </svg>
  );
}

export default function Navbar({ onOpenSearch }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [unread, setUnread] = useState(true);
  const notifRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <header className="qlearn-navbar">
      <div className="qlearn-nav-inner">
        <NavLink to="/" className="qlearn-brand" onClick={() => setMobileOpen(false)}>
          <AtomLogo size={34} />
          <span className="qlearn-brand-title">QLearn</span>
          <span className="qlearn-brand-divider" />
          <span className="qlearn-brand-tagline">AI-Powered Quantum Learning</span>
        </NavLink>

        <nav aria-label="Primary Navigation">
          <ul className="qlearn-nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `qlearn-nav-link ${isActive ? 'active' : ''}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="qlearn-nav-actions">
          <button
            type="button"
            className="qlearn-icon-btn"
            aria-label="Search algorithms and lessons"
            onClick={onOpenSearch}
          >
            <Search size={19} strokeWidth={2.1} />
          </button>

          <div className="position-relative" ref={notifRef}>
            <button
              type="button"
              className="qlearn-icon-btn"
              aria-label="Notifications"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setUnread(false);
              }}
            >
              <Bell size={19} strokeWidth={2.1} />
              {unread && <span className="qlearn-notif-dot" />}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="qlearn-notif-popover"
                >
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <span className="fw-bold" style={{ fontSize: '0.88rem', color: 'var(--text-navy)' }}>
                      Learning Updates
                    </span>
                    <span className="badge rounded-pill" style={{ background: '#EFEAFF', color: '#743BFF', fontSize: '0.72rem' }}>
                      2 New
                    </span>
                  </div>
                  <div className="d-flex flex-column gap-2">
                    <div
                      className="p-2 rounded-3 d-flex gap-2 align-items-start"
                      style={{ background: '#F8F7FF', cursor: 'pointer' }}
                      onClick={() => {
                        setNotifOpen(false);
                        navigate('/algorithms/grover');
                      }}
                    >
                      <Sparkles size={16} color="#743BFF" className="mt-1 flex-shrink-0" />
                      <div>
                        <div className="fw-semibold" style={{ fontSize: '0.82rem' }}>
                          Grover&apos;s Circuit Ready
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-slate)' }}>
                          Try the 2-qubit amplitude amplification preset in Simulator.
                        </div>
                      </div>
                    </div>
                    <div
                      className="p-2 rounded-3 d-flex gap-2 align-items-start"
                      style={{ background: '#F8F7FF', cursor: 'pointer' }}
                      onClick={() => {
                        setNotifOpen(false);
                        navigate('/progress');
                      }}
                    >
                      <CheckCircle2 size={16} color="#318BFF" className="mt-1 flex-shrink-0" />
                      <div>
                        <div className="fw-semibold" style={{ fontSize: '0.82rem' }}>
                          5-Day Quantum Streak!
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-slate)' }}>
                          You completed 10 lessons. Keep going to unlock QFT mastery.
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="qlearn-avatar-btn"
            aria-label="User Progress Profile"
            onClick={() => navigate('/progress')}
            title="View Learning Progress"
          >
            <User size={18} strokeWidth={2.2} />
          </button>

          <button
            type="button"
            className="qlearn-mobile-toggle"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="qlearn-mobile-drawer position-absolute start-0 end-0"
            style={{ top: '74px', zIndex: 999 }}
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => `qlearn-nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
