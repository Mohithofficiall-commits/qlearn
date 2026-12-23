export const ALGORITHMS = [
  {
    id: 'deutsch',
    name: "Deutsch's Algorithm",
    shortName: "Deutsch's\nAlgorithm",
    category: 'Foundational',
    difficulty: 'Beginner',
    duration: '15 min',
    qubits: 2,
    iconType: 'waveform',
    iconBg: '#EFEAFF',
    iconColor: '#743BFF',
    tagline: 'Determine if a black-box function is constant or balanced in a single query.',
    summary:
      "Deutsch's algorithm was the first quantum algorithm to demonstrate an exponential speedup over classical deterministic computation, using superposition and phase kickback.",
    classicalComplexity: '2 queries (deterministic)',
    quantumComplexity: '1 query',
    steps: [
      {
        title: 'Initialize Qubits',
        description: 'Prepare qubit q0 in |0⟩ and ancilla qubit q1 in |1⟩ using an X gate.',
        formula: '|ψ₀⟩ = |0⟩ ⊗ |1⟩',
      },
      {
        title: 'Create Superposition',
        description: 'Apply Hadamard (H) gates to both qubits to enter an equal superposition.',
        formula: '|ψ₁⟩ = (|0⟩ + |1⟩)/√2 ⊗ (|0⟩ - |1⟩)/√2',
      },
      {
        title: 'Apply Quantum Oracle (U_f)',
        description: 'Query the oracle once. Phase kickback encodes f(0) ⊕ f(1) into the relative phase of q0.',
        formula: '|ψ₂⟩ = (-1)^{f(0)} (|0⟩ + (-1)^{f(0)⊕f(1)}|1⟩)/√2 ⊗ |-⟩',
      },
      {
        title: 'Interference & Measurement',
        description: 'Apply H to q0. Measuring 0 means constant; measuring 1 means balanced.',
        formula: 'P(0) = 1 if f(0)=f(1), else P(1) = 1',
      },
    ],
    presetCircuit: {
      qubits: 2,
      columns: [
        { q0: 'I', q1: 'X' },
        { q0: 'H', q1: 'H' },
        { q0: 'CNOT_CTRL', q1: 'CNOT_TGT' },
        { q0: 'H', q1: 'I' },
      ],
    },
    qiskitCode: `from qiskit import QuantumCircuit
qc = QuantumCircuit(2, 1)
qc.x(1)
qc.h([0, 1])
qc.cx(0, 1)  # Balanced oracle f(x) = x
qc.h(0)
qc.measure(0, 0)`,
  },
  {
    id: 'grover',
    name: "Grover's Algorithm",
    shortName: "Grover's\nAlgorithm",
    category: 'Search & Optimization',
    difficulty: 'Intermediate',
    duration: '25 min',
    qubits: 2,
    iconType: 'search',
    iconBg: '#E6F3FF',
    iconColor: '#318BFF',
    tagline: 'Unstructured database search in O(√N) queries via amplitude amplification.',
    summary:
      "Grover's algorithm provides a quadratic speedup for searching an unsorted database of N items. It repeatedly applies a phase oracle and a diffusion operator to amplify the target state's probability.",
    classicalComplexity: 'O(N) queries',
    quantumComplexity: 'O(√N) queries',
    steps: [
      {
        title: 'Uniform Superposition',
        description: 'Apply Hadamard gates to all qubits so every computational basis state has equal amplitude 1/√N.',
        formula: '|s⟩ = H^{⊗n}|0⟩^{⊗n}',
      },
      {
        title: 'Phase Oracle',
        description: 'Flip the sign (phase by π) of the marked target state |ω⟩ while leaving others unchanged.',
        formula: 'U_ω|x⟩ = -|x⟩ if x = ω else |x⟩',
      },
      {
        title: 'Grover Diffusion Operator',
        description: 'Reflect amplitudes about the mean amplitude, boosting the target state probability.',
        formula: 'U_s = 2|s⟩⟨s| - I',
      },
      {
        title: 'Repeat & Measure',
        description: 'For 2 qubits (N=4), a single iteration yields 100% probability of measuring |11⟩.',
        formula: 'Iterations ≈ (π/4)√N',
      },
    ],
    presetCircuit: {
      qubits: 2,
      columns: [
        { q0: 'H', q1: 'H' },
        { q0: 'CZ_CTRL', q1: 'CZ_TGT' },
        { q0: 'H', q1: 'H' },
        { q0: 'X', q1: 'X' },
        { q0: 'CZ_CTRL', q1: 'CZ_TGT' },
        { q0: 'X', q1: 'X' },
        { q0: 'H', q1: 'H' },
      ],
    },
    qiskitCode: `from qiskit import QuantumCircuit
qc = QuantumCircuit(2)
qc.h([0, 1])
qc.cz(0, 1)      # Oracle marking |11>
qc.h([0, 1])
qc.x([0, 1])
qc.cz(0, 1)      # Diffusion
qc.x([0, 1])
qc.h([0, 1])`,
  },
  {
    id: 'shor',
    name: "Shor's Algorithm",
    shortName: "Shor's\nAlgorithm",
    category: 'Cryptography',
    difficulty: 'Advanced',
    duration: '35 min',
    qubits: 3,
    iconType: 'lock',
    iconBg: '#EFEAFF',
    iconColor: '#743BFF',
    tagline: 'Exponentially faster integer factorization threatening RSA encryption.',
    summary:
      "Shor's algorithm reduces integer factorization to period-finding of a modular exponentiation function, solved exponentially faster using Quantum Phase Estimation and the Quantum Fourier Transform.",
    classicalComplexity: 'Sub-exponential O(exp(n^{1/3}))',
    quantumComplexity: 'Polynomial O(n³)',
    steps: [
      {
        title: 'Classical Reduction',
        description: 'Pick a random coprime a < N. Factoring N reduces to finding the period r of f(x) = a^x mod N.',
        formula: 'a^r ≡ 1 (mod N)',
      },
      {
        title: 'Quantum Superposition & Modular Exp',
        description: 'Create a superposition in the counting register and compute a^x mod N into the target register.',
        formula: '∑ |x⟩|a^x mod N⟩ / √Q',
      },
      {
        title: 'Inverse QFT',
        description: 'Apply QFT† to the counting register to convert periodicity into sharp frequency peaks.',
        formula: 'QFT†|ψ⟩ → peaks at k·Q/r',
      },
      {
        title: 'Continued Fractions',
        description: 'Extract the period r classically and compute gcd(a^{r/2} ± 1, N) to recover prime factors.',
        formula: 'p, q = gcd(a^{r/2} ± 1, N)',
      },
    ],
    presetCircuit: {
      qubits: 3,
      columns: [
        { q0: 'H', q1: 'H', q2: 'X' },
        { q0: 'CNOT_CTRL', q1: 'I', q2: 'CNOT_TGT' },
        { q0: 'H', q1: 'S', q2: 'I' },
        { q0: 'I', q1: 'H', q2: 'I' },
      ],
    },
    qiskitCode: `# Conceptual 3-qubit period-finding circuit
from qiskit import QuantumCircuit
qc = QuantumCircuit(3)
qc.h([0, 1])
qc.x(2)
qc.cx(0, 2)
qc.h(0)
qc.s(1)
qc.h(1)`,
  },
  {
    id: 'qft',
    name: 'Quantum Fourier Transform',
    shortName: 'Quantum\nFourier Transform',
    category: 'Subroutines',
    difficulty: 'Intermediate',
    duration: '25 min',
    qubits: 3,
    iconType: 'wave',
    iconBg: '#EFEAFF',
    iconColor: '#743BFF',
    tagline: 'Maps computational basis states into the quantum frequency domain.',
    summary:
      'The Quantum Fourier Transform (QFT) is the quantum analogue of the discrete Fourier transform. It is the core engine behind Shor’s algorithm, Quantum Phase Estimation, and quantum arithmetic.',
    classicalComplexity: 'O(N log N) via FFT',
    quantumComplexity: 'O((log N)²) gates',
    steps: [
      {
        title: 'Hadamard on Most Significant Qubit',
        description: 'Transform the first qubit into an equal superposition sensitive to its binary phase.',
        formula: 'H|x₁⟩ = (|0⟩ + e^{2πi(0.x₁)}|1⟩)/√2',
      },
      {
        title: 'Controlled Phase Rotations',
        description: 'Apply controlled-R_k gates from lower qubits to encode finer fractional binary phases.',
        formula: 'R_k = diag(1, e^{2πi/2^k})',
      },
      {
        title: 'Cascade Across Qubits',
        description: 'Repeat Hadamard and controlled phase gates for each subsequent qubit.',
        formula: '⊗_{j=1}^n (|0⟩ + e^{2πi 0.x_j...x_n}|1⟩)/√2',
      },
      {
        title: 'Qubit Reversal (SWAP)',
        description: 'Swap qubit order at the end so output bits align with standard big-endian representation.',
        formula: 'SWAP(q₀, q_{n-1})',
      },
    ],
    presetCircuit: {
      qubits: 3,
      columns: [
        { q0: 'X', q1: 'I', q2: 'X' },
        { q0: 'H', q1: 'I', q2: 'I' },
        { q0: 'S', q1: 'H', q2: 'I' },
        { q0: 'T', q1: 'S', q2: 'H' },
      ],
    },
    qiskitCode: `from qiskit.circuit.library import QFT
qc = QFT(num_qubits=3, approximation_degree=0, do_swaps=True)
qc.decompose().draw()`,
  },
  {
    id: 'bell-state',
    name: 'Bell State & Entanglement',
    shortName: 'Bell State\nEntanglement',
    category: 'Foundational',
    difficulty: 'Beginner',
    duration: '10 min',
    qubits: 2,
    iconType: 'sparkles',
    iconBg: '#E6F3FF',
    iconColor: '#318BFF',
    tagline: 'Generate maximally entangled two-qubit quantum states.',
    summary:
      'A Bell state is the simplest example of quantum entanglement. Measuring one qubit instantaneously determines the state of its partner, regardless of distance.',
    classicalComplexity: 'N/A (non-classical)',
    quantumComplexity: '2 gates (H + CNOT)',
    steps: [
      {
        title: 'Start in |00⟩',
        description: 'Both qubits begin in the computational ground state |0⟩.',
        formula: '|ψ₀⟩ = |00⟩',
      },
      {
        title: 'Superposition via Hadamard',
        description: 'Apply H to q0 to create (|0⟩ + |1⟩)/√2 ⊗ |0⟩.',
        formula: '|ψ₁⟩ = (|00⟩ + |10⟩)/√2',
      },
      {
        title: 'Entangle with CNOT',
        description: 'Flip q1 conditioned on q0 being |1⟩, producing the Bell pair |Φ⁺⟩.',
        formula: '|Φ⁺⟩ = (|00⟩ + |11⟩)/√2',
      },
    ],
    presetCircuit: {
      qubits: 2,
      columns: [
        { q0: 'H', q1: 'I' },
        { q0: 'CNOT_CTRL', q1: 'CNOT_TGT' },
      ],
    },
    qiskitCode: `from qiskit import QuantumCircuit
qc = QuantumCircuit(2)
qc.h(0)
qc.cx(0, 1)`,
  },
  {
    id: 'bernstein-vazirani',
    name: 'Bernstein-Vazirani Algorithm',
    shortName: 'Bernstein-Vazirani\nAlgorithm',
    category: 'Foundational',
    difficulty: 'Intermediate',
    duration: '20 min',
    qubits: 3,
    iconType: 'cpu',
    iconBg: '#EFEAFF',
    iconColor: '#743BFF',
    tagline: 'Recover a hidden n-bit string s in a single oracle query.',
    summary:
      'An extension of Deutsch-Jozsa that learns a secret bitstring s encoded inside f(x) = s · x (mod 2) in just one query, compared to n classical queries.',
    classicalComplexity: 'n queries',
    quantumComplexity: '1 query',
    steps: [
      {
        title: 'Initialize & Superpose',
        description: 'Prepare n input qubits in |+⟩ and ancilla in |-⟩.',
        formula: '|+⟩^{⊗n} ⊗ |-⟩',
      },
      {
        title: 'Query Inner-Product Oracle',
        description: 'Apply CNOTs from qubits where s_i = 1 into the ancilla.',
        formula: 'U_f|x⟩|-⟩ = (-1)^{s·x}|x⟩|-⟩',
      },
      {
        title: 'Decode Secret String',
        description: 'Apply H^{⊗n} to read out s directly from the measurement.',
        formula: 'H^{⊗n}(∑ (-1)^{s·x}|x⟩) = |s⟩',
      },
    ],
    presetCircuit: {
      qubits: 3,
      columns: [
        { q0: 'H', q1: 'H', q2: 'X' },
        { q0: 'I', q1: 'I', q2: 'H' },
        { q0: 'CNOT_CTRL', q1: 'I', q2: 'CNOT_TGT' },
        { q0: 'H', q1: 'H', q2: 'I' },
      ],
    },
    qiskitCode: `from qiskit import QuantumCircuit
qc = QuantumCircuit(3, 2)
qc.x(2)
qc.h([0, 1, 2])
qc.cx(0, 2)  # Secret string s = "10"
qc.h([0, 1])`,
  },
];
