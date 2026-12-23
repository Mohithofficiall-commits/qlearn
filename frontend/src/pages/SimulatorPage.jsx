import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, RotateCcw, Play, Plus, Trash2, Sparkles } from 'lucide-react';
import { ALGORITHMS } from '../data/algorithms';
import { GATE_DEFINITIONS, simulateCircuit, sampleMeasurements } from '../utils/quantumSimulator';

const SINGLE_GATES = ['H', 'X', 'Y', 'Z', 'S', 'T'];
const DEFAULT_COLS = 6;

function createEmptyColumns(count = DEFAULT_COLS) {
  return Array.from({ length: count }, () => ({ q0: 'I', q1: 'I', q2: 'I' }));
}

export default function SimulatorPage() {
  const [searchParams] = useSearchParams();
  const [numQubits, setNumQubits] = useState(2);
  const [columns, setColumns] = useState(() => [
    { q0: 'H', q1: 'I', q2: 'I' },
    { q0: 'CNOT_CTRL', q1: 'CNOT_TGT', q2: 'I' },
    { q0: 'I', q1: 'I', q2: 'I' },
    { q0: 'I', q1: 'I', q2: 'I' },
    { q0: 'I', q1: 'I', q2: 'I' },
    { q0: 'I', q1: 'I', q2: 'I' },
  ]);
  const [activeGate, setActiveGate] = useState('H');
  const [shotResults, setShotResults] = useState(null);
  const [activePresetName, setActivePresetName] = useState('Bell State & Entanglement');

  // Load preset from URL query (?preset=deutsch etc.)
  useEffect(() => {
    const presetId = searchParams.get('preset');
    if (presetId) {
      loadPreset(presetId);
    }
  }, [searchParams]);

  const loadPreset = (algoId) => {
    const algo = ALGORITHMS.find((a) => a.id === algoId);
    if (!algo || !algo.presetCircuit) return;
    const { qubits, columns: presetCols } = algo.presetCircuit;
    setNumQubits(qubits);
    const padded = [...presetCols];
    while (padded.length < DEFAULT_COLS) {
      padded.push({ q0: 'I', q1: 'I', q2: 'I' });
    }
    setColumns(
      padded.map((c) => ({
        q0: c.q0 || 'I',
        q1: c.q1 || 'I',
        q2: c.q2 || 'I',
      }))
    );
    setActivePresetName(algo.name);
    setShotResults(null);
  };

  const handleReset = () => {
    setColumns(createEmptyColumns(DEFAULT_COLS));
    setActivePresetName('Custom Circuit');
    setShotResults(null);
  };

  const handleCellClick = (colIdx, qubitIdx) => {
    setShotResults(null);
    setActivePresetName('Custom Circuit');
    setColumns((prev) => {
      const next = prev.map((c) => ({ ...c }));
      const col = next[colIdx];
      const key = `q${qubitIdx}`;

      if (activeGate === 'ERASE') {
        if (col[key] === 'CNOT_CTRL' || col[key] === 'CNOT_TGT') {
          for (let q = 0; q < numQubits; q++) {
            if (col[`q${q}`] === 'CNOT_CTRL' || col[`q${q}`] === 'CNOT_TGT') col[`q${q}`] = 'I';
          }
        } else if (col[key] === 'CZ_CTRL' || col[key] === 'CZ_TGT') {
          for (let q = 0; q < numQubits; q++) {
            if (col[`q${q}`] === 'CZ_CTRL' || col[`q${q}`] === 'CZ_TGT') col[`q${q}`] = 'I';
          }
        } else {
          col[key] = 'I';
        }
        return next;
      }

      if (activeGate === 'CNOT') {
        if (numQubits < 2) return next;
        const targetQ = (qubitIdx + 1) % numQubits;
        // Clear any existing 2-qubit gate in this column
        for (let q = 0; q < numQubits; q++) {
          if (col[`q${q}`].startsWith('CNOT') || col[`q${q}`].startsWith('CZ')) {
            col[`q${q}`] = 'I';
          }
        }
        col[`q${qubitIdx}`] = 'CNOT_CTRL';
        col[`q${targetQ}`] = 'CNOT_TGT';
        return next;
      }

      // Toggle off if same single gate clicked again
      col[key] = col[key] === activeGate ? 'I' : activeGate;
      return next;
    });
  };

  const sim = useMemo(() => simulateCircuit(numQubits, columns), [numQubits, columns]);

  const handleRunShots = () => {
    setShotResults(sampleMeasurements(sim.results, 1024));
  };

  // Bloch sphere SVG projection for Qubit 0
  const blochPx = 85 + sim.bloch.x * 36 + sim.bloch.y * 16;
  const blochPy = 85 - sim.bloch.z * 52 + sim.bloch.y * 10;

  return (
    <div className="qlearn-page-wrapper">
      <div className="container" style={{ maxWidth: '1280px' }}>
        {/* Header */}
        <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3 mb-4">
          <div>
            <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2" style={{ background: '#E6F3FF', color: '#318BFF', fontSize: '0.8rem', fontWeight: 600 }}>
              <Cpu size={14} /> Real-Time Statevector Simulator
            </div>
            <h1 className="fw-bold mb-1" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)' }}>
              Quantum Circuit <span className="text-gradient-blue">Playground</span>
            </h1>
            <p className="mb-0" style={{ color: 'var(--text-slate)' }}>
              Select a gate below and click any qubit wire slot to build and simulate quantum circuits live.
            </p>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            {[1, 2, 3].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => {
                  setNumQubits(q);
                  setShotResults(null);
                }}
                className="btn btn-sm rounded-pill px-3 fw-semibold"
                style={{
                  background: numQubits === q ? 'var(--gradient-pill)' : '#FFFFFF',
                  color: numQubits === q ? '#FFFFFF' : 'var(--text-navy)',
                  border: numQubits === q ? 'none' : '1px solid var(--border-lavender)',
                }}
              >
                {q} Qubit{q > 1 ? 's' : ''}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setColumns((c) => [...c, { q0: 'I', q1: 'I', q2: 'I' }])}
              className="btn btn-sm rounded-pill px-3 fw-semibold bg-white border"
              style={{ borderColor: 'var(--border-lavender)', color: 'var(--text-navy)' }}
            >
              <Plus size={14} className="me-1" /> Step
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="btn btn-sm rounded-pill px-3 fw-semibold bg-white border"
              style={{ borderColor: 'var(--border-lavender)', color: '#EF4444' }}
            >
              <RotateCcw size={14} className="me-1" /> Reset
            </button>
          </div>
        </div>

        {/* Presets Bar */}
        <div className="qlearn-card p-3 mb-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div className="d-flex align-items-center gap-2 flex-wrap">
            <span className="fw-semibold d-inline-flex align-items-center gap-1" style={{ fontSize: '0.86rem', color: 'var(--text-navy)' }}>
              <Sparkles size={15} color="#743BFF" /> Quick Presets:
            </span>
            {ALGORITHMS.slice(0, 5).map((algo) => (
              <button
                key={algo.id}
                type="button"
                onClick={() => loadPreset(algo.id)}
                className="btn btn-sm rounded-pill px-3"
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  background: activePresetName === algo.name ? '#EFEAFF' : '#FAF9FF',
                  color: activePresetName === algo.name ? '#743BFF' : 'var(--text-slate)',
                  border: `1px solid ${activePresetName === algo.name ? '#743BFF' : 'rgba(17,21,46,0.08)'}`,
                }}
              >
                {algo.name.replace(' Algorithm', '').replace(' & Entanglement', '')}
              </button>
            ))}
          </div>

          <button type="button" className="qlearn-btn-primary py-2 px-3" style={{ fontSize: '0.86rem' }} onClick={handleRunShots}>
            <Play size={15} fill="#fff" /> Measure (1024 Shots)
          </button>
        </div>

        <div className="row g-4">
          {/* Left: Gate Palette + Circuit Grid */}
          <div className="col-lg-8">
            <div className="qlearn-card p-4 mb-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h5 className="fw-bold mb-0" style={{ fontSize: '1rem' }}>Gate Palette</h5>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-slate)' }}>
                  Active: <strong style={{ color: '#743BFF' }}>{activeGate}</strong> — click a wire slot to place
                </span>
              </div>

              <div className="d-flex flex-wrap gap-2 mb-4">
                {SINGLE_GATES.map((gId) => {
                  const g = GATE_DEFINITIONS[gId];
                  const isActive = activeGate === gId;
                  return (
                    <button
                      key={gId}
                      type="button"
                      onClick={() => setActiveGate(gId)}
                      title={g.desc}
                      className="btn d-flex flex-column align-items-center justify-content-center rounded-3"
                      style={{
                        width: 58,
                        height: 54,
                        background: isActive ? g.color : g.bg,
                        color: isActive ? '#FFFFFF' : g.color,
                        border: `1.5px solid ${isActive ? g.color : 'transparent'}`,
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        boxShadow: isActive ? '0 8px 18px -4px rgba(116,59,255,0.35)' : 'none',
                      }}
                    >
                      <span style={{ fontSize: '1.05rem', lineHeight: 1 }}>{g.label}</span>
                      <span style={{ fontSize: '0.62rem', fontFamily: 'var(--font-body)', opacity: 0.9 }}>{g.name.split(' ')[0]}</span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setActiveGate('CNOT')}
                  disabled={numQubits < 2}
                  title="Places CNOT control on clicked qubit and target on next qubit"
                  className="btn d-flex flex-column align-items-center justify-content-center rounded-3"
                  style={{
                    width: 68,
                    height: 54,
                    background: activeGate === 'CNOT' ? '#743BFF' : '#EFEAFF',
                    color: activeGate === 'CNOT' ? '#FFFFFF' : '#743BFF',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                  }}
                >
                  <span style={{ fontSize: '1rem', lineHeight: 1 }}>•—⊕</span>
                  <span style={{ fontSize: '0.62rem', fontFamily: 'var(--font-body)' }}>CNOT</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveGate('ERASE')}
                  className="btn d-flex flex-column align-items-center justify-content-center rounded-3"
                  style={{
                    width: 64,
                    height: 54,
                    background: activeGate === 'ERASE' ? '#EF4444' : '#FEF2F2',
                    color: activeGate === 'ERASE' ? '#FFFFFF' : '#EF4444',
                    fontWeight: 600,
                  }}
                >
                  <Trash2 size={16} />
                  <span style={{ fontSize: '0.62rem' }}>Erase</span>
                </button>
              </div>

              {/* Circuit Canvas */}
              <div
                className="p-3 rounded-4"
                style={{
                  background: '#FAF9FF',
                  border: '1px solid var(--border-lavender)',
                  overflowX: 'auto',
                }}
              >
                <div style={{ minWidth: `${columns.length * 64 + 70}px` }}>
                  {Array.from({ length: numQubits }).map((_, qIdx) => (
                    <div
                      key={qIdx}
                      className="d-flex align-items-center position-relative"
                      style={{ height: '62px' }}
                    >
                      {/* Qubit Label */}
                      <div
                        className="fw-bold me-3 flex-shrink-0"
                        style={{
                          width: '54px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.88rem',
                          color: 'var(--text-navy)',
                        }}
                      >
                        q{qIdx} |0⟩
                      </div>

                      {/* Horizontal Wire Line */}
                      <div
                        style={{
                          position: 'absolute',
                          left: '64px',
                          right: '12px',
                          top: '50%',
                          height: '2px',
                          background: 'linear-gradient(90deg, rgba(116,59,255,0.35), rgba(49,139,255,0.35))',
                          zIndex: 0,
                        }}
                      />

                      {/* Gate Slots */}
                      <div className="d-flex align-items-center gap-3 position-relative" style={{ zIndex: 2 }}>
                        {columns.map((col, colIdx) => {
                          const gateId = col[`q${qIdx}`] || 'I';
                          const gateDef = GATE_DEFINITIONS[gateId] || GATE_DEFINITIONS.I;
                          const isControl = gateId === 'CNOT_CTRL' || gateId === 'CZ_CTRL';
                          const isTarget = gateId === 'CNOT_TGT' || gateId === 'CZ_TGT';

                          // Check if we need a vertical connector line downwards from this cell
                          let hasConnectorDown = false;
                          if (isControl || isTarget) {
                            for (let below = qIdx + 1; below < numQubits; below++) {
                              const belowGate = col[`q${below}`] || 'I';
                              if (
                                (gateId.startsWith('CNOT') && belowGate.startsWith('CNOT')) ||
                                (gateId.startsWith('CZ') && belowGate.startsWith('CZ'))
                              ) {
                                hasConnectorDown = true;
                              }
                            }
                          }

                          return (
                            <div key={colIdx} className="position-relative d-flex align-items-center justify-content-center" style={{ width: 48, height: 48 }}>
                              {hasConnectorDown && (
                                <motion.div
                                  initial={{ scaleY: 0 }}
                                  animate={{ scaleY: 1 }}
                                  style={{
                                    position: 'absolute',
                                    top: '24px',
                                    width: '2.5px',
                                    height: '62px',
                                    background: '#743BFF',
                                    zIndex: 1,
                                    transformOrigin: 'top',
                                  }}
                                />
                              )}

                              <button
                                type="button"
                                onClick={() => handleCellClick(colIdx, qIdx)}
                                className="btn p-0 d-flex align-items-center justify-content-center position-relative"
                                style={{
                                  width: isControl ? 18 : 44,
                                  height: isControl ? 18 : 44,
                                  borderRadius: isControl || isTarget ? '50%' : '12px',
                                  background:
                                    gateId === 'I'
                                      ? 'rgba(255,255,255,0.85)'
                                      : isControl
                                      ? '#743BFF'
                                      : gateDef.bg,
                                  color: isControl ? '#FFFFFF' : gateDef.color,
                                  border:
                                    gateId === 'I'
                                      ? '1.5px dashed rgba(116,59,255,0.22)'
                                      : `2px solid ${gateDef.color}`,
                                  fontFamily: 'var(--font-mono)',
                                  fontWeight: 700,
                                  fontSize: gateId === 'I' ? '0.75rem' : '1rem',
                                  zIndex: 2,
                                  boxShadow: gateId === 'I' ? 'none' : '0 4px 12px rgba(116,59,255,0.16)',
                                }}
                                title={`Click to place ${activeGate} on q${qIdx} step ${colIdx + 1}`}
                              >
                                {gateId === 'I' ? '+' : gateDef.label}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Statevector Table */}
            <div className="qlearn-card p-4">
              <h5 className="fw-bold mb-3" style={{ fontSize: '1rem' }}>Exact Statevector Amplitudes</h5>
              <div className="table-responsive">
                <table className="table table-sm align-middle mb-0" style={{ fontSize: '0.86rem' }}>
                  <thead>
                    <tr style={{ color: 'var(--text-muted)' }}>
                      <th>Basis State</th>
                      <th>Amplitude (a + bi)</th>
                      <th>Probability</th>
                      <th>Phase</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sim.results.map((r) => (
                      <tr key={r.ket}>
                        <td><span className="quantum-ket">{r.ket}</span></td>
                        <td style={{ fontFamily: 'var(--font-mono)' }}>
                          {r.re >= 0 ? ' ' : ''}{r.re.toFixed(3)} {r.im >= 0 ? '+' : '-'} {Math.abs(r.im).toFixed(3)}i
                        </td>
                        <td className="fw-semibold" style={{ color: r.probability > 0 ? '#743BFF' : 'var(--text-muted)' }}>
                          {r.probability}%
                        </td>
                        <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-slate)' }}>
                          {r.probability > 0 ? `${r.phaseDeg}°` : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right: Probabilities & Bloch Sphere */}
          <div className="col-lg-4 d-flex flex-column gap-4">
            {/* Probability Histogram */}
            <div className="qlearn-card p-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h5 className="fw-bold mb-0" style={{ fontSize: '1rem' }}>
                  {shotResults ? 'Measured Counts (1024 Shots)' : 'State Probabilities'}
                </h5>
                <span className="badge rounded-pill" style={{ background: '#EFEAFF', color: '#743BFF', fontSize: '0.74rem' }}>
                  {activePresetName.split(' ')[0]}
                </span>
              </div>

              <div className="d-flex flex-column gap-3">
                {sim.results.map((r) => {
                  const pct = shotResults
                    ? Number(((shotResults[r.ket] / 1024) * 100).toFixed(1))
                    : r.probability;
                  return (
                    <div key={r.ket}>
                      <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.84rem' }}>
                        <span className="fw-bold" style={{ fontFamily: 'var(--font-mono)' }}>{r.ket}</span>
                        <span className="fw-semibold" style={{ color: '#743BFF' }}>
                          {shotResults ? `${shotResults[r.ket]} shots (${pct}%)` : `${pct}%`}
                        </span>
                      </div>
                      <div className="progress" style={{ height: '10px', background: '#F1EEFF', borderRadius: '99px' }}>
                        <motion.div
                          className="progress-bar"
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.35 }}
                          style={{
                            background: 'var(--gradient-primary)',
                            borderRadius: '99px',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Qubit 0 Bloch Sphere */}
            <div className="qlearn-card p-4 text-center">
              <h5 className="fw-bold mb-1" style={{ fontSize: '1rem' }}>Qubit 0 Bloch Sphere</h5>
              <p className="mb-2" style={{ fontSize: '0.78rem', color: 'var(--text-slate)' }}>
                Reduced single-qubit state vector
              </p>
              <svg width="170" height="170" viewBox="0 0 170 170" className="mx-auto d-block">
                <defs>
                  <radialGradient id="simBloch" cx="40%" cy="35%" r="60%">
                    <stop offset="0%" stopColor="#EFEAFF" />
                    <stop offset="70%" stopColor="#E0EAFF" />
                    <stop offset="100%" stopColor="#C7D2FE" />
                  </radialGradient>
                </defs>
                <text x="85" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="#743BFF" fontFamily="JetBrains Mono">|0⟩</text>
                <text x="85" y="164" textAnchor="middle" fontSize="11" fontWeight="700" fill="#318BFF" fontFamily="JetBrains Mono">|1⟩</text>
                <circle cx="85" cy="85" r="56" fill="url(#simBloch)" stroke="#A78BFA" strokeWidth="1.5" />
                <ellipse cx="85" cy="85" rx="56" ry="18" fill="none" stroke="rgba(116,59,255,0.3)" strokeDasharray="3 3" />
                <line x1="85" y1="24" x2="85" y2="146" stroke="rgba(17,21,46,0.22)" strokeWidth="1" />
                <line x1="25" y1="85" x2="145" y2="85" stroke="rgba(17,21,46,0.2)" strokeWidth="1" />
                <line x1="85" y1="85" x2={blochPx} y2={blochPy} stroke="#743BFF" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="85" cy="85" r="3.5" fill="#11152E" />
                <circle cx={blochPx} cy={blochPy} r="5.5" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1.5" />
              </svg>
              <div className="d-flex justify-content-center gap-3 mt-2" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-slate)' }}>
                <span>x: {sim.bloch.x}</span>
                <span>y: {sim.bloch.y}</span>
                <span>z: {sim.bloch.z}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
