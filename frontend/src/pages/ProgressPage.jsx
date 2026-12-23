import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Award, Flame, BookOpen, CheckCircle2, ArrowRight } from 'lucide-react';
import { LEARNING_MODULES } from '../data/learningModules';

export default function ProgressPage({ completedLessons, quizHistory }) {
  const navigate = useNavigate();

  const totalLessons = LEARNING_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);
  const doneCount = completedLessons.length;
  const overallPct = Math.round((doneCount / totalLessons) * 100);
  const avgQuiz =
    quizHistory.length > 0
      ? Math.round(quizHistory.reduce((a, b) => a + b, 0) / quizHistory.length)
      : 83;

  const stats = [
    { label: 'Lessons Completed', value: `${doneCount}/${totalLessons}`, icon: BookOpen, bg: '#EFEAFF', color: '#743BFF' },
    { label: 'Average Quiz Score', value: `${avgQuiz}%`, icon: Award, bg: '#E6F3FF', color: '#318BFF' },
    { label: 'Learning Streak', value: '5 Days', icon: Flame, bg: '#FEF3C7', color: '#D97706' },
    { label: 'Overall Mastery', value: `${overallPct}%`, icon: BarChart3, bg: '#D1FAE5', color: '#10B981' },
  ];

  return (
    <div className="qlearn-page-wrapper">
      <div className="container" style={{ maxWidth: '1200px' }}>
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
          <div>
            <h1 className="fw-bold mb-1" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)' }}>
              Your Learning <span className="text-gradient-purple">Progress</span>
            </h1>
            <p className="mb-0" style={{ color: 'var(--text-slate)' }}>
              Track your completed modules, quiz performance, and quantum algorithm mastery.
            </p>
          </div>
          <button type="button" className="qlearn-btn-primary py-2 px-4" onClick={() => navigate('/learn')}>
            Continue Learning <ArrowRight size={16} />
          </button>
        </div>

        {/* Stat Cards */}
        <div className="row g-3 mb-4">
          {stats.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div className="col-sm-6 col-lg-3" key={s.label}>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="qlearn-card p-3 d-flex align-items-center gap-3"
                >
                  <div
                    className="d-flex align-items-center justify-content-center rounded-4 flex-shrink-0"
                    style={{ width: 48, height: 48, background: s.bg, color: s.color }}
                  >
                    <Icon size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-slate)', fontWeight: 500 }}>{s.label}</div>
                    <div className="fw-bold" style={{ fontSize: '1.35rem', color: 'var(--text-navy)' }}>{s.value}</div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Module Progress Breakdown */}
        <div className="row g-4">
          <div className="col-lg-7">
            <div className="qlearn-card p-4 h-100">
              <h5 className="fw-bold mb-3">Curriculum Mastery by Module</h5>
              <div className="d-flex flex-column gap-3">
                {LEARNING_MODULES.map((mod) => {
                  const modDone = mod.lessons.filter((l) => completedLessons.includes(l.id)).length;
                  const pct = Math.round((modDone / mod.lessons.length) * 100);
                  return (
                    <div key={mod.id}>
                      <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.88rem' }}>
                        <span className="fw-semibold">{mod.title}</span>
                        <span className="fw-bold" style={{ color: '#743BFF' }}>{pct}%</span>
                      </div>
                      <div className="progress" style={{ height: '9px', background: '#F1EEFF', borderRadius: '99px' }}>
                        <div
                          className="progress-bar"
                          style={{
                            width: `${pct}%`,
                            background: 'var(--gradient-pill)',
                            borderRadius: '99px',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="qlearn-card p-4 h-100">
              <h5 className="fw-bold mb-3">Recent Quiz &amp; Activity</h5>
              <div className="d-flex flex-column gap-2">
                {quizHistory.map((scoreVal, i) => (
                  <div
                    key={i}
                    className="d-flex align-items-center justify-content-between p-2 rounded-3"
                    style={{ background: '#FAF9FF', border: '1px solid var(--border-lavender)' }}
                  >
                    <div className="d-flex align-items-center gap-2">
                      <CheckCircle2 size={17} color="#10B981" />
                      <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>
                        Quantum Challenge Attempt #{i + 1}
                      </span>
                    </div>
                    <span className="badge rounded-pill" style={{ background: '#EFEAFF', color: '#743BFF' }}>
                      {scoreVal}%
                    </span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="qlearn-btn-secondary w-100 mt-4 py-2"
                onClick={() => navigate('/practice')}
              >
                Take Another Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
