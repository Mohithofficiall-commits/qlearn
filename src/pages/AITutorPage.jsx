import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bot, Send, Sparkles, User, Cpu, ArrowRight } from 'lucide-react';

const SUGGESTED_PROMPTS = [
  'Explain superposition and Hadamard gates simply',
  "How does Grover's Algorithm achieve O(√N) speedup?",
  "Walk me through Deutsch's Algorithm phase kickback",
  "Why does Shor's Algorithm use the Quantum Fourier Transform?",
];

function generateTutorReply(input) {
  const q = input.toLowerCase();

  if (q.includes('grover')) {
    return {
      text: "Grover's Algorithm searches an unsorted database of N items in O(√N) steps instead of O(N). It works in two repeating steps:\n\n1. **Phase Oracle**: Flips the sign (phase) of the target state |ω⟩.\n2. **Diffusion Operator**: Reflects all amplitudes about their average, amplifying |ω⟩'s probability while shrinking all others.\n\nFor 2 qubits (N = 4), just 1 iteration gives 100% probability on the marked state!",
      preset: 'grover',
      presetLabel: "Open Grover's Circuit in Simulator",
    };
  }

  if (q.includes('deutsch')) {
    return {
      text: "Deutsch's Algorithm decides whether a black-box function f:{0,1}→{0,1} is **constant** or **balanced** in just **1 query** (classically you need 2).\n\nThe secret is **phase kickback**: by setting the ancilla qubit to |-⟩ = (|0⟩ - |1⟩)/√2, the oracle encodes f(0) ⊕ f(1) into the relative phase of the first qubit. A final Hadamard gate converts that phase into a 0 (constant) or 1 (balanced) measurement!",
      preset: 'deutsch',
      presetLabel: "Try Deutsch's Circuit",
    };
  }

  if (q.includes('shor') || q.includes('rsa') || q.includes('fourier') || q.includes('qft')) {
    return {
      text: "Shor's Algorithm factors large integers in polynomial time O(n³) by turning factoring into **period-finding** for f(x) = a^x mod N.\n\nThe **Quantum Fourier Transform (QFT)** converts periodic amplitudes in the counting register into sharp frequency peaks. Measuring those peaks lets us extract the period r using continued fractions, which reveals the prime factors of N.",
      preset: 'qft',
      presetLabel: 'Explore QFT Circuit',
    };
  }

  if (q.includes('bell') || q.includes('entangle')) {
    return {
      text: "To create a **Bell State** |Φ⁺⟩ = (|00⟩ + |11⟩)/√2:\n\n1. Apply a **Hadamard (H)** gate to q0 to put it in superposition.\n2. Apply a **CNOT** gate with q0 as control and q1 as target.\n\nNow both qubits are maximally entangled — measuring q0 as 0 guarantees q1 is 0, and 1 guarantees 1!",
      preset: 'bell-state',
      presetLabel: 'Load Bell State Circuit',
    };
  }

  return {
    text: "Great question! In quantum computing, a **qubit** can exist in a linear combination (superposition) α|0⟩ + β|1⟩ where |α|² + |β|² = 1.\n\nApplying a **Hadamard (H)** gate maps |0⟩ to (|0⟩ + |1⟩)/√2, giving an equal 50/50 measurement probability. Combined with **phase** and **entanglement (CNOT)**, quantum algorithms create constructive interference on correct answers and destructive interference on wrong ones.",
    preset: 'bell-state',
    presetLabel: 'Experiment in Simulator',
  };
}

export default function AITutorPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      text: "Hi! I'm your **QLearn AI Quantum Tutor**. Ask me anything about qubits, quantum gates, Bloch spheres, or algorithms like Deutsch, Grover, QFT, and Shor!",
    },
  ]);

  const endRef = useRef(null);

  useEffect(() => {
    const topic = searchParams.get('topic');
    if (topic) {
      handleSend(`Explain ${topic} step by step`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textOverride) => {
    const text = (textOverride ?? input).trim();
    if (!text) return;

    const userMsg = { id: Date.now(), role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    if (!textOverride) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateTutorReply(text);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          text: reply.text,
          preset: reply.preset,
          presetLabel: reply.presetLabel,
        },
      ]);
      setIsTyping(false);
    }, 550);
  };

  return (
    <div className="qlearn-page-wrapper">
      <div className="container" style={{ maxWidth: '1040px' }}>
        <div className="row g-4">
          {/* Left Sidebar: Suggested Topics */}
          <div className="col-lg-4">
            <div className="qlearn-card p-4 h-100">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div
                  className="d-flex align-items-center justify-content-center rounded-4"
                  style={{ width: 48, height: 48, background: 'var(--gradient-pill)', color: '#FFFFFF' }}
                >
                  <Bot size={25} />
                </div>
                <div>
                  <h4 className="fw-bold mb-0" style={{ fontSize: '1.1rem' }}>AI Quantum Tutor</h4>
                  <span style={{ fontSize: '0.78rem', color: '#10B981', fontWeight: 600 }}>
                    ● Online • Interactive Mode
                  </span>
                </div>
              </div>

              <p style={{ fontSize: '0.86rem', color: 'var(--text-slate)', lineHeight: 1.55 }}>
                Get personalized explanations, mathematical intuition, and direct circuit links tailored to your question.
              </p>

              <div className="fw-semibold mb-2 mt-3" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                TRY ASKING
              </div>
              <div className="d-flex flex-column gap-2">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSend(prompt)}
                    className="btn text-start p-2 rounded-3"
                    style={{
                      background: '#FAF9FF',
                      border: '1px solid var(--border-lavender)',
                      fontSize: '0.83rem',
                      color: 'var(--text-navy)',
                      fontWeight: 500,
                    }}
                  >
                    <Sparkles size={13} color="#743BFF" className="me-1" /> {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Chat Window */}
          <div className="col-lg-8">
            <div className="qlearn-card d-flex flex-column" style={{ height: '580px', overflow: 'hidden' }}>
              {/* Chat Messages */}
              <div className="p-4 flex-grow-1" style={{ overflowY: 'auto', background: '#FCFBFF' }}>
                <div className="d-flex flex-column gap-3">
                  {messages.map((msg) => {
                    const isUser = msg.role === 'user';
                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`d-flex gap-2 ${isUser ? 'justify-content-end' : 'justify-content-start'}`}
                      >
                        {!isUser && (
                          <div
                            className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                            style={{ width: 34, height: 34, background: '#EFEAFF', color: '#743BFF' }}
                          >
                            <Bot size={18} />
                          </div>
                        )}

                        <div
                          className="p-3 rounded-4"
                          style={{
                            maxWidth: '78%',
                            background: isUser ? 'var(--gradient-pill)' : '#FFFFFF',
                            color: isUser ? '#FFFFFF' : 'var(--text-navy)',
                            border: isUser ? 'none' : '1px solid var(--border-lavender)',
                            boxShadow: '0 4px 14px rgba(17,21,46,0.05)',
                            fontSize: '0.9rem',
                            lineHeight: 1.58,
                            whiteSpace: 'pre-line',
                          }}
                        >
                          {msg.text.replace(/\*\*/g, '')}

                          {msg.preset && (
                            <div className="mt-2 pt-2 border-top">
                              <button
                                type="button"
                                onClick={() => navigate(`/simulate?preset=${msg.preset}`)}
                                className="btn btn-sm rounded-pill px-3 fw-semibold d-inline-flex align-items-center gap-1"
                                style={{ background: '#EFEAFF', color: '#743BFF', fontSize: '0.8rem' }}
                              >
                                <Cpu size={14} /> {msg.presetLabel} <ArrowRight size={13} />
                              </button>
                            </div>
                          )}
                        </div>

                        {isUser && (
                          <div
                            className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                            style={{ width: 34, height: 34, background: 'var(--gradient-primary)', color: '#FFFFFF' }}
                          >
                            <User size={17} />
                          </div>
                        )}
                      </motion.div>
                    );
                  })}

                  {isTyping && (
                    <div className="d-flex align-items-center gap-2" style={{ color: 'var(--text-slate)', fontSize: '0.84rem' }}>
                      <div
                        className="d-flex align-items-center justify-content-center rounded-circle"
                        style={{ width: 34, height: 34, background: '#EFEAFF', color: '#743BFF' }}
                      >
                        <Bot size={18} />
                      </div>
                      <span>AI Tutor is thinking...</span>
                    </div>
                  )}
                  <div ref={endRef} />
                </div>
              </div>

              {/* Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="p-3 bg-white border-top d-flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about quantum gates, interference, Grover's search, or Shor's factoring..."
                  className="form-control rounded-pill px-4"
                  style={{ borderColor: 'var(--border-lavender)', fontSize: '0.92rem' }}
                />
                <button type="submit" className="qlearn-btn-primary px-4 py-2">
                  <Send size={16} /> Send
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
