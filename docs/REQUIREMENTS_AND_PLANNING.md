# QLearn — Requirements Analysis & Project Plan

**Repository:** https://github.com/Mohithofficiall-commits/qlearn

---

## 1. Executive Summary

**QLearn** is an AI-based interactive quantum algorithm learning platform designed with a bright, modern SaaS aesthetic (white & soft lavender surfaces, `#743BFF` purple and `#318BFF` blue accents, `#11152E` dark navy typography). The platform bridges conceptual quantum computing theory and hands-on experimentation through a guided curriculum, a real-time multi-qubit statevector simulator, an interactive AI Tutor, and gamified assessments.

---

## 2. Functional Requirements

| ID | Module | Requirement Description | Implementation File(s) |
| :--- | :--- | :--- | :--- |
| **FR-1** | **Navigation & Global Search** | Sticky responsive navbar with QLearn atom logo, tagline, 6 route pills (`Home`, `Learn`, `Simulate`, `AI Tutor`, `Practice`, `Progress`), quick search modal, notifications popover, profile link, and mobile drawer. | `src/components/Navbar.jsx`, `src/components/SearchModal.jsx` |
| **FR-2** | **Homepage & Hero Scene** | Two-column hero with `AI-Based • Interactive • Hands-on` badge, gradient display headline, `Start Learning` & `Watch Demo` CTAs, custom quantum laptop/Bloch sphere/circuit/chip/AI robot illustration, 4 feature cards, and 4 popular algorithm cards. | `src/pages/HomePage.jsx`, `src/components/QuantumHeroIllustration.jsx`, `src/components/DemoModal.jsx` |
| **FR-3** | **Learning Dashboard** | Structured modules from Beginner to Advanced with level filters, completion progress bar, interactive lesson checklists persisted in `localStorage`, and direct links to simulator presets. | `src/pages/LearnPage.jsx`, `src/data/learningModules.js` |
| **FR-4** | **Algorithm Library & Tutorials** | Filterable catalog of quantum algorithms (`Deutsch`, `Grover`, `Shor`, `QFT`, `Bell State`, `Bernstein-Vazirani`) with complexity comparisons, step-by-step math walkthroughs, Qiskit code snippets, and one-click simulator loading. | `src/pages/AlgorithmsPage.jsx`, `src/pages/AlgorithmDetailPage.jsx`, `src/data/algorithms.js` |
| **FR-5** | **Quantum Circuit Simulator** | Interactive 1–3 qubit circuit builder supporting `H`, `X`, `Y`, `Z`, `S`, `T`, `CNOT`, and `CZ` gates; quick algorithm presets; exact complex statevector amplitudes; probability bars; 1024-shot sampling; and Qubit 0 Bloch sphere projection. | `src/pages/SimulatorPage.jsx`, `src/utils/quantumSimulator.js` |
| **FR-6** | **AI Quantum Tutor** | Chat-style assistant with suggested prompts, contextual quantum explanations, typing indicator, and action buttons that open relevant circuits in the simulator. | `src/pages/AITutorPage.jsx` |
| **FR-7** | **Practice & Quizzes** | Interactive multi-question quiz with instant correctness feedback, conceptual explanations, score calculation, and automatic persistence to progress history. | `src/pages/PracticePage.jsx`, `src/data/quizData.js` |
| **FR-8** | **Progress Dashboard** | Learning analytics showing completed lessons, average quiz score, streak metrics, per-module mastery bars, and recent quiz attempts. | `src/pages/ProgressPage.jsx` |

---

## 3. Non-Functional Requirements

- **Visual Design & Theme:** Light-mode SaaS palette (`#FFFFFF` primary, `#F6F4FF` lavender secondary, `#743BFF` purple, `#318BFF` blue, `#11152E` dark navy) defined via CSS custom properties in `src/styles/theme.css` and `src/styles/global.css`.
- **Responsiveness:** Bootstrap 5 grid combined with custom media queries for desktop, tablet, and mobile viewports.
- **Animations:** Smooth page transitions, floating hero elements, and interactive card/button hover states powered by Framer Motion (`framer-motion`).
- **Accuracy & Determinism:** Client-side complex-number linear algebra engine in `src/utils/quantumSimulator.js` ensures exact statevector probabilities without backend latency.
- **Persistence:** User lesson progress and quiz history stored in browser `localStorage` via `src/App.jsx`.

---

## 4. System Architecture

```mermaid
flowchart LR
  User["Learner Browser"] --> Router["React Router (App.jsx)"]
  Router --> Home["HomePage + Hero Illustration"]
  Router --> Learn["LearnPage + Modules"]
  Router --> Algos["AlgorithmsPage + DetailPage"]
  Router --> Sim["SimulatorPage"]
  Router --> Tutor["AITutorPage"]
  Router --> Practice["PracticePage"]
  Router --> Progress["ProgressPage"]
  Sim --> Engine["quantumSimulator.js (Statevector Engine)"]
  Learn --> Storage["localStorage Persistence"]
  Practice --> Storage
  Storage --> Progress
```

**Technology Stack:** React 19, Vite 6, JavaScript (JSX), CSS3, Bootstrap 5.3, Lucide React, Framer Motion, React Router DOM 7.

---

## 5. Project Implementation Plan & Status

| Phase | Deliverable | Status |
| :--- | :--- | :--- |
| **Phase 1: Project Setup** | Initialize Vite + React JSX workspace, install dependencies, configure `.gitignore` and routing | Completed |
| **Phase 2: Design System & Homepage** | Implement CSS tokens, sticky `Navbar`, `QuantumHeroIllustration`, `DemoModal`, `SearchModal`, feature & algorithm cards | Completed |
| **Phase 3: Quantum Simulation Engine** | Build 1–3 qubit complex statevector simulator, Bloch sphere projection, and 1024-shot sampler | Completed |
| **Phase 4: Learning & Assessment Pages** | Build `LearnPage`, `AlgorithmsPage`, `AlgorithmDetailPage`, `SimulatorPage`, `AITutorPage`, `PracticePage`, `ProgressPage` | Completed |
| **Phase 5: Verification & Deployment** | Production build (`vite build`), statevector math verification, and push to GitHub (`main` branch) | Completed |

---

## 6. Recommended Next-Stage Enhancements

1. **Live LLM Backend for AI Tutor:** Connect `src/pages/AITutorPage.jsx` to a streaming API endpoint (e.g., Gemini API) with circuit-state context injection.
2. **4+ Qubit & Custom Gate Support:** Extend `src/utils/quantumSimulator.js` with parameterized rotation gates (`Rx(θ)`, `Ry(θ)`, `Rz(θ)`) and QASM export.
3. **Cloud User Accounts:** Replace `localStorage` with authenticated cloud persistence for cross-device progress tracking.
