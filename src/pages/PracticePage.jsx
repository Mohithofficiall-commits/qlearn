import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Award, RotateCcw, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { QUIZ_QUESTIONS } from '../data/quizData';

export default function PracticePage({ onSaveQuizScore }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const navigate = useNavigate();

  const currentQ = QUIZ_QUESTIONS[currentIdx];

  const handleSelect = (optIdx) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
    } else {
      const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
      onSaveQuizScore?.(pct);
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="qlearn-page-wrapper">
      <div className="container" style={{ maxWidth: '820px' }}>
        <div className="text-center mb-4">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2" style={{ background: '#EFEAFF', color: '#743BFF', fontSize: '0.8rem', fontWeight: 600 }}>
            <Sparkles size={14} /> Practice &amp; Evaluate
          </div>
          <h1 className="fw-bold mb-1" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)' }}>
            Quantum Algorithm <span className="text-gradient-purple">Quiz Challenge</span>
          </h1>
          <p className="mb-0" style={{ color: 'var(--text-slate)' }}>
            Test your understanding of superposition, entanglement, and landmark quantum algorithms.
          </p>
        </div>

        {finished ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="qlearn-card p-5 text-center"
          >
            <div
              className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
              style={{ width: 72, height: 72, background: '#EFEAFF', color: '#743BFF' }}
            >
              <Award size={36} />
            </div>
            <h2 className="fw-bold mb-2">Quiz Completed!</h2>
            <p className="mb-3" style={{ fontSize: '1.1rem', color: 'var(--text-slate)' }}>
              You scored <strong style={{ color: '#743BFF' }}>{score} / {QUIZ_QUESTIONS.length}</strong> (
              {Math.round((score / QUIZ_QUESTIONS.length) * 100)}%)
            </p>
            <div className="d-flex justify-content-center gap-3 flex-wrap mt-4">
              <button type="button" className="qlearn-btn-secondary" onClick={handleRestart}>
                <RotateCcw size={17} /> Retake Quiz
              </button>
              <button type="button" className="qlearn-btn-primary" onClick={() => navigate('/progress')}>
                View Progress Dashboard <ArrowRight size={17} />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="qlearn-card p-4 p-md-5"
          >
            <div className="d-flex align-items-center justify-content-between mb-3">
              <span className="badge rounded-pill px-3 py-1" style={{ background: '#EFEAFF', color: '#743BFF', fontSize: '0.78rem' }}>
                {currentQ.topic} &bull; {currentQ.difficulty}
              </span>
              <span style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-slate)' }}>
                Question {currentIdx + 1} of {QUIZ_QUESTIONS.length}
              </span>
            </div>

            <div className="progress mb-4" style={{ height: '7px', background: '#F1EEFF', borderRadius: '99px' }}>
              <div
                className="progress-bar"
                style={{
                  width: `${((currentIdx + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                  background: 'var(--gradient-pill)',
                  borderRadius: '99px',
                }}
              />
            </div>

            <h4 className="fw-bold mb-4" style={{ fontSize: '1.2rem', lineHeight: 1.45 }}>
              {currentQ.question}
            </h4>

            <div className="d-flex flex-column gap-2 mb-4">
              {currentQ.options.map((opt, idx) => {
                const isPicked = selected === idx;
                const isCorrect = idx === currentQ.correctIndex;
                let bg = '#FAF9FF';
                let border = 'rgba(17,21,46,0.1)';
                let textColor = 'var(--text-navy)';

                if (selected !== null) {
                  if (isCorrect) {
                    bg = '#ECFDF5';
                    border = '#10B981';
                    textColor = '#065F46';
                  } else if (isPicked && !isCorrect) {
                    bg = '#FEF2F2';
                    border = '#EF4444';
                    textColor = '#991B1B';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    disabled={selected !== null}
                    className="btn text-start p-3 rounded-4 d-flex align-items-center justify-content-between"
                    style={{
                      background: bg,
                      border: `1.5px solid ${border}`,
                      color: textColor,
                      fontWeight: 500,
                      fontSize: '0.94rem',
                    }}
                  >
                    <span>{opt}</span>
                    {selected !== null && isCorrect && <CheckCircle2 size={19} color="#10B981" />}
                    {selected !== null && isPicked && !isCorrect && <XCircle size={19} color="#EF4444" />}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-4 mb-3"
                style={{ background: '#F5F3FF', border: '1px solid rgba(116,59,255,0.2)', fontSize: '0.88rem' }}
              >
                <strong style={{ color: '#743BFF' }}>Explanation: </strong>
                {currentQ.explanation}
              </motion.div>
            )}

            <div className="d-flex justify-content-between align-items-center">
              <span style={{ fontSize: '0.86rem', color: 'var(--text-slate)' }}>
                Current Score: <strong>{score}</strong>
              </span>
              {selected !== null && (
                <button type="button" className="qlearn-btn-primary py-2 px-4" onClick={handleNext}>
                  {currentIdx + 1 < QUIZ_QUESTIONS.length ? 'Next Question' : 'Finish Quiz'} <ArrowRight size={16} />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
