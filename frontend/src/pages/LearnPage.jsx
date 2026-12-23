import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BookOpen, CheckCircle2, Circle, Clock, ArrowRight, Sparkles, Cpu } from 'lucide-react';
import { LEARNING_MODULES } from '../data/learningModules';

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function LearnPage({ completedLessons, onToggleLesson }) {
  const [selectedLevel, setSelectedLevel] = useState('All');
  const navigate = useNavigate();

  const filteredModules =
    selectedLevel === 'All'
      ? LEARNING_MODULES
      : LEARNING_MODULES.filter((m) => m.level === selectedLevel);

  const totalLessons = LEARNING_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);
  const doneCount = completedLessons.length;
  const pct = Math.round((doneCount / totalLessons) * 100);

  return (
    <div className="qlearn-page-wrapper">
      <div className="container" style={{ maxWidth: '1240px' }}>
        {/* Header Banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="qlearn-card p-4 mb-4"
          style={{
            background: 'linear-gradient(135deg, #FFFFFF 0%, #F4F0FF 100%)',
          }}
        >
          <div className="row align-items-center g-3">
            <div className="col-lg-8">
              <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2" style={{ background: '#EFEAFF', color: '#743BFF', fontSize: '0.8rem', fontWeight: 600 }}>
                <BookOpen size={14} /> Structured Quantum Curriculum
              </div>
              <h1 className="fw-bold mb-2" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                Learning <span className="text-gradient-purple">Dashboard</span>
              </h1>
              <p className="mb-0" style={{ color: 'var(--text-slate)', maxWidth: '640px' }}>
                Progress from foundational qubit mechanics to advanced quantum algorithms. Check off lessons as you master them or launch directly into the simulator.
              </p>
            </div>

            <div className="col-lg-4">
              <div className="p-3 rounded-4 bg-white border" style={{ borderColor: 'var(--border-lavender)' }}>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="fw-semibold" style={{ fontSize: '0.88rem' }}>Overall Mastery</span>
                  <span className="fw-bold" style={{ color: '#743BFF' }}>{pct}%</span>
                </div>
                <div className="progress" style={{ height: '9px', background: '#EFEAFF', borderRadius: '99px' }}>
                  <div
                    className="progress-bar"
                    style={{
                      width: `${pct}%`,
                      background: 'var(--gradient-pill)',
                      borderRadius: '99px',
                      transition: 'width 0.35s ease',
                    }}
                  />
                </div>
                <div className="mt-2 d-flex justify-content-between" style={{ fontSize: '0.78rem', color: 'var(--text-slate)' }}>
                  <span>{doneCount} of {totalLessons} lessons completed</span>
                  <span style={{ color: '#318BFF', fontWeight: 600, cursor: 'pointer' }} onClick={() => navigate('/progress')}>
                    View Stats →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filter Pills */}
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
          <div className="d-flex flex-wrap gap-2">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className="btn rounded-pill px-3 py-1 fw-semibold"
                style={{
                  fontSize: '0.88rem',
                  background: selectedLevel === lvl ? 'var(--gradient-pill)' : '#FFFFFF',
                  color: selectedLevel === lvl ? '#FFFFFF' : 'var(--text-navy)',
                  border: selectedLevel === lvl ? 'none' : '1px solid var(--border-lavender)',
                  boxShadow: selectedLevel === lvl ? '0 6px 14px -4px rgba(116,59,255,0.4)' : 'none',
                }}
              >
                {lvl}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="qlearn-btn-secondary py-2 px-3"
            style={{ fontSize: '0.86rem' }}
            onClick={() => navigate('/algorithms')}
          >
            <Sparkles size={15} color="#743BFF" /> Explore Algorithm Library
          </button>
        </div>

        {/* Modules Grid */}
        <div className="row g-4">
          {filteredModules.map((mod, idx) => {
            const modDone = mod.lessons.filter((l) => completedLessons.includes(l.id)).length;
            const modPct = Math.round((modDone / mod.lessons.length) * 100);
            return (
              <div className="col-lg-6" key={mod.id}>
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="qlearn-card p-4 h-100 d-flex flex-column"
                >
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <span
                      className="badge rounded-pill px-3 py-1"
                      style={{
                        background:
                          mod.level === 'Beginner'
                            ? '#DCFCE7'
                            : mod.level === 'Intermediate'
                            ? '#E0F2FE'
                            : '#EFEAFF',
                        color: mod.badgeColor,
                        fontSize: '0.76rem',
                        fontWeight: 700,
                      }}
                    >
                      {mod.level}
                    </span>
                    <span className="d-inline-flex align-items-center gap-1" style={{ fontSize: '0.8rem', color: 'var(--text-slate)' }}>
                      <Clock size={14} /> {mod.duration}
                    </span>
                  </div>

                  <h3 className="fw-bold mb-2" style={{ fontSize: '1.18rem' }}>{mod.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-slate)', lineHeight: 1.55 }}>
                    {mod.description}
                  </p>

                  {/* Lesson Checklist */}
                  <div className="d-flex flex-column gap-2 my-2 flex-grow-1">
                    {mod.lessons.map((lesson) => {
                      const isDone = completedLessons.includes(lesson.id);
                      return (
                        <div
                          key={lesson.id}
                          onClick={() => onToggleLesson(lesson.id)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => e.key === 'Enter' && onToggleLesson(lesson.id)}
                          className="d-flex align-items-center justify-content-between p-2 rounded-3"
                          style={{
                            background: isDone ? '#F5F3FF' : '#FAF9FF',
                            border: `1px solid ${isDone ? 'rgba(116,59,255,0.22)' : 'rgba(17,21,46,0.06)'}`,
                            cursor: 'pointer',
                            transition: 'background 0.15s ease',
                          }}
                        >
                          <div className="d-flex align-items-center gap-2">
                            {isDone ? (
                              <CheckCircle2 size={18} color="#743BFF" />
                            ) : (
                              <Circle size={18} color="#94A3B8" />
                            )}
                            <span
                              style={{
                                fontSize: '0.86rem',
                                fontWeight: isDone ? 600 : 500,
                                color: isDone ? 'var(--text-navy)' : 'var(--text-slate)',
                              }}
                            >
                              {lesson.title}
                            </span>
                          </div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{lesson.duration}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Card Footer */}
                  <div className="d-flex align-items-center justify-content-between pt-3 mt-2 border-top">
                    <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#743BFF' }}>
                      {modDone}/{mod.lessons.length} Completed ({modPct}%)
                    </span>
                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-sm rounded-pill px-3 fw-semibold"
                        style={{ background: '#EFEAFF', color: '#743BFF', fontSize: '0.82rem' }}
                        onClick={() => navigate(`/simulate?preset=${mod.linkedAlgo}`)}
                      >
                        <Cpu size={14} className="me-1" /> Simulate
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm rounded-pill px-3 fw-semibold text-white"
                        style={{ background: 'var(--gradient-pill)', fontSize: '0.82rem' }}
                        onClick={() => navigate(`/algorithms/${mod.linkedAlgo}`)}
                      >
                        Study <ArrowRight size={14} className="ms-1" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
