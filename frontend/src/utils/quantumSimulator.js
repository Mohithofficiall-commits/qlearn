// Exact Complex-Number Statevector Quantum Circuit Simulator (1 to 3 Qubits)

const SQRT1_2 = Math.SQRT1_2;

export const GATE_DEFINITIONS = {
  I: { id: 'I', label: 'I', name: 'Identity', color: '#94A3B8', bg: '#F1F5F9', desc: 'No operation (wire)' },
  H: { id: 'H', label: 'H', name: 'Hadamard', color: '#743BFF', bg: '#EFEAFF', desc: 'Creates equal superposition' },
  X: { id: 'X', label: 'X', name: 'Pauli-X', color: '#318BFF', bg: '#E6F3FF', desc: 'Quantum NOT (bit flip)' },
  Y: { id: 'Y', label: 'Y', name: 'Pauli-Y', color: '#EC4899', bg: '#FCE7F3', desc: 'Bit + phase flip' },
  Z: { id: 'Z', label: 'Z', name: 'Pauli-Z', color: '#8B5CF6', bg: '#F3E8FF', desc: 'Phase flip (π rotation)' },
  S: { id: 'S', label: 'S', name: 'Phase S', color: '#0EA5E9', bg: '#E0F2FE', desc: 'π/2 phase rotation' },
  T: { id: 'T', label: 'T', name: 'T Gate', color: '#10B981', bg: '#D1FAE5', desc: 'π/4 phase rotation' },
  CNOT_CTRL: { id: 'CNOT_CTRL', label: '•', name: 'CNOT Control', color: '#743BFF', bg: '#EFEAFF', desc: 'Control qubit for CNOT' },
  CNOT_TGT: { id: 'CNOT_TGT', label: '⊕', name: 'CNOT Target', color: '#743BFF', bg: '#EFEAFF', desc: 'Target qubit for CNOT' },
  CZ_CTRL: { id: 'CZ_CTRL', label: '•', name: 'CZ Control', color: '#318BFF', bg: '#E6F3FF', desc: 'Control qubit for CZ' },
  CZ_TGT: { id: 'CZ_TGT', label: 'Z', name: 'CZ Target', color: '#318BFF', bg: '#E6F3FF', desc: 'Target qubit for CZ' },
};

const SINGLE_MATRICES = {
  I: [
    [{ re: 1, im: 0 }, { re: 0, im: 0 }],
    [{ re: 0, im: 0 }, { re: 1, im: 0 }],
  ],
  H: [
    [{ re: SQRT1_2, im: 0 }, { re: SQRT1_2, im: 0 }],
    [{ re: SQRT1_2, im: 0 }, { re: -SQRT1_2, im: 0 }],
  ],
  X: [
    [{ re: 0, im: 0 }, { re: 1, im: 0 }],
    [{ re: 1, im: 0 }, { re: 0, im: 0 }],
  ],
  Y: [
    [{ re: 0, im: 0 }, { re: 0, im: -1 }],
    [{ re: 0, im: 1 }, { re: 0, im: 0 }],
  ],
  Z: [
    [{ re: 1, im: 0 }, { re: 0, im: 0 }],
    [{ re: 0, im: 0 }, { re: -1, im: 0 }],
  ],
  S: [
    [{ re: 1, im: 0 }, { re: 0, im: 0 }],
    [{ re: 0, im: 0 }, { re: 0, im: 1 }],
  ],
  T: [
    [{ re: 1, im: 0 }, { re: 0, im: 0 }],
    [{ re: 0, im: 0 }, { re: SQRT1_2, im: SQRT1_2 }],
  ],
};

function cAdd(a, b) {
  return { re: a.re + b.re, im: a.im + b.im };
}

function cMul(a, b) {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re,
  };
}

function applySingleQubitGate(state, numQubits, targetQubit, matrix) {
  const size = 1 << numQubits;
  const next = new Array(size);
  const bitMask = 1 << (numQubits - 1 - targetQubit);

  for (let i = 0; i < size; i++) {
    if ((i & bitMask) === 0) {
      const j = i | bitMask;
      const a0 = state[i];
      const a1 = state[j];
      next[i] = cAdd(cMul(matrix[0][0], a0), cMul(matrix[0][1], a1));
      next[j] = cAdd(cMul(matrix[1][0], a0), cMul(matrix[1][1], a1));
    }
  }
  return next;
}

function applyControlledGate(state, numQubits, ctrlQubit, tgtQubit, type) {
  const size = 1 << numQubits;
  const next = [...state];
  const ctrlMask = 1 << (numQubits - 1 - ctrlQubit);
  const tgtMask = 1 << (numQubits - 1 - tgtQubit);

  for (let i = 0; i < size; i++) {
    if ((i & ctrlMask) !== 0) {
      if (type === 'CNOT') {
        if ((i & tgtMask) === 0) {
          const j = i | tgtMask;
          next[i] = state[j];
          next[j] = state[i];
        }
      } else if (type === 'CZ') {
        if ((i & tgtMask) !== 0) {
          next[i] = { re: -state[i].re, im: -state[i].im };
        }
      }
    }
  }
  return next;
}

export function simulateCircuit(numQubits, columns) {
  const size = 1 << numQubits;
  let state = Array.from({ length: size }, (_, idx) =>
    idx === 0 ? { re: 1, im: 0 } : { re: 0, im: 0 }
  );

  for (const col of columns) {
    // Check for controlled gates in this column
    let cnotCtrl = -1;
    let cnotTgt = -1;
    let czCtrl = -1;
    let czTgt = -1;

    for (let q = 0; q < numQubits; q++) {
      const gate = col[`q${q}`] || 'I';
      if (gate === 'CNOT_CTRL') cnotCtrl = q;
      if (gate === 'CNOT_TGT') cnotTgt = q;
      if (gate === 'CZ_CTRL') czCtrl = q;
      if (gate === 'CZ_TGT') czTgt = q;
    }

    if (cnotCtrl !== -1 && cnotTgt !== -1) {
      state = applyControlledGate(state, numQubits, cnotCtrl, cnotTgt, 'CNOT');
    }
    if (czCtrl !== -1 && czTgt !== -1) {
      state = applyControlledGate(state, numQubits, czCtrl, czTgt, 'CZ');
    }

    // Apply single qubit gates
    for (let q = 0; q < numQubits; q++) {
      const gate = col[`q${q}`] || 'I';
      if (SINGLE_MATRICES[gate] && gate !== 'I') {
        state = applySingleQubitGate(state, numQubits, q, SINGLE_MATRICES[gate]);
      }
    }
  }

  const results = state.map((amp, idx) => {
    const prob = amp.re * amp.re + amp.im * amp.im;
    const label = idx.toString(2).padStart(numQubits, '0');
    const phase = Math.atan2(amp.im, amp.re);
    return {
      ket: `|${label}⟩`,
      bits: label,
      re: Number(amp.re.toFixed(4)),
      im: Number(amp.im.toFixed(4)),
      probability: Number((prob * 100).toFixed(2)),
      phaseDeg: Math.round((phase * 180) / Math.PI),
    };
  });

  // Compute reduced Bloch vector for qubit 0
  const bloch = computeQubit0Bloch(state, numQubits);

  return { state, results, bloch };
}

function computeQubit0Bloch(state, numQubits) {
  const half = 1 << (numQubits - 1);
  let rho00 = 0;
  let rho11 = 0;
  let rho01Re = 0;
  let rho01Im = 0;

  for (let i = 0; i < half; i++) {
    const a = state[i];
    const b = state[i + half];
    rho00 += a.re * a.re + a.im * a.im;
    rho11 += b.re * b.re + b.im * b.im;
    // a * conj(b)
    rho01Re += a.re * b.re + a.im * b.im;
    rho01Im += a.im * b.re - a.re * b.im;
  }

  return {
    x: Number((2 * rho01Re).toFixed(3)),
    y: Number((-2 * rho01Im).toFixed(3)),
    z: Number((rho00 - rho11).toFixed(3)),
  };
}

export function sampleMeasurements(results, shots = 1024) {
  const counts = {};
  results.forEach((r) => {
    counts[r.ket] = 0;
  });

  for (let s = 0; s < shots; s++) {
    let r = Math.random() * 100;
    for (const item of results) {
      r -= item.probability;
      if (r <= 0) {
        counts[item.ket] += 1;
        break;
      }
    }
  }
  return counts;
}
