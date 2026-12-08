export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    topic: 'Superposition',
    difficulty: 'Beginner',
    question: 'What state is produced when a Hadamard (H) gate acts on the |0⟩ state?',
    options: [
      '|1⟩',
      '(|0⟩ + |1⟩) / √2',
      '(|0⟩ - |1⟩) / √2',
      '(|0⟩ + i|1⟩) / √2',
    ],
    correctIndex: 1,
    explanation:
      'The Hadamard gate maps |0⟩ to |+⟩ = (|0⟩ + |1⟩)/√2, creating an equal superposition with 50% probability for 0 and 50% for 1.',
  },
  {
    id: 'q2',
    topic: 'Entanglement',
    difficulty: 'Beginner',
    question: 'Which two-gate sequence creates the Bell state |Φ⁺⟩ = (|00⟩ + |11⟩)/√2 from |00⟩?',
    options: [
      'X on q0, then Z on q1',
      'H on q0, then H on q1',
      'H on q0, then CNOT(control=q0, target=q1)',
      'CNOT(q0, q1), then X on q0',
    ],
    correctIndex: 2,
    explanation:
      'Applying H to q0 gives (|00⟩ + |10⟩)/√2. Then CNOT flips q1 when q0 is 1, resulting in the maximally entangled Bell state (|00⟩ + |11⟩)/√2.',
  },
  {
    id: 'q3',
    topic: "Deutsch's Algorithm",
    difficulty: 'Intermediate',
    question: "How many oracle queries does Deutsch's algorithm need to determine if f:{0,1}→{0,1} is constant or balanced?",
    options: [
      '1 query',
      '2 queries',
      '4 queries',
      'log₂(N) queries',
    ],
    correctIndex: 0,
    explanation:
      'Classically you need 2 queries (f(0) and f(1)). Quantumly, phase kickback and interference allow Deutsch’s algorithm to decide in just 1 oracle query.',
  },
  {
    id: 'q4',
    topic: "Grover's Algorithm",
    difficulty: 'Intermediate',
    question: "What is the query complexity of Grover's search algorithm for an unsorted database of N items?",
    options: [
      'O(N)',
      'O(log N)',
      'O(√N)',
      'O(1)',
    ],
    correctIndex: 2,
    explanation:
      "Grover's amplitude amplification provides a quadratic speedup over classical O(N) search, finding the marked item in O(√N) queries.",
  },
  {
    id: 'q5',
    topic: "Shor's Algorithm",
    difficulty: 'Advanced',
    question: "Which quantum subroutine is the key engine inside Shor's period-finding step?",
    options: [
      'Grover Diffusion Operator',
      'Inverse Quantum Fourier Transform (QFT†)',
      'Variational Ansatz',
      'Swap Test',
    ],
    correctIndex: 1,
    explanation:
      "Shor's algorithm uses Quantum Phase Estimation with the Inverse Quantum Fourier Transform (QFT†) to extract the period r from modular exponentiation.",
  },
  {
    id: 'q6',
    topic: 'Quantum Gates',
    difficulty: 'Beginner',
    question: 'Applying a Pauli-Z gate to the |+⟩ state transforms it into which state?',
    options: [
      '|0⟩',
      '|1⟩',
      '|-⟩ = (|0⟩ - |1⟩) / √2',
      '|+⟩ unchanged',
    ],
    correctIndex: 2,
    explanation:
      'Pauli-Z leaves |0⟩ unchanged and multiplies |1⟩ by -1, so Z(|0⟩ + |1⟩)/√2 = (|0⟩ - |1⟩)/√2 = |-⟩.',
  },
];
