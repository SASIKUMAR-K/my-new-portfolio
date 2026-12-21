import { useState, useRef, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSend,
  FiUser,
  FiZap,
  FiTrash2,
  FiCpu,
  FiMic,
  FiMicOff,
  FiVolume2,
  FiVolumeX,
  FiDownload,
} from 'react-icons/fi';
import PageWrapper from '../components/PageWrapper';
import { localAiFallback } from '../data/portfolioData';
import { useNexus } from '../context/nexusContext';
import { soundEngine } from '../utils/soundEngine';
import './SpeakWithMe.css';

const API_URL = import.meta.env.VITE_AI_API_URL || 'https://portfolio-ai-dev-murex.vercel.app';

const SUGGESTIONS = [
  { icon: '🏢', text: 'Tell me about your System Engineer role at TCS' },
  { icon: '🚀', text: 'Walk me through your best full-stack & IoT projects' },
  { icon: '⚡', text: 'What are your LeetCode & DSA stats?' },
  { icon: '☁️', text: 'How is this portfolio & CI/CD pipeline architected?' },
  { icon: '♟️', text: 'Tell me about your Chess & Badminton achievements' },
  { icon: '🤝', text: 'How can I hire or contact you?' },
];

const INITIAL_GREETING =
  "Hey! I'm **Sasikumar's Neural AI Twin** 🤖\nPowered by **Gemini 2.5 Flash** — ask me anything about my role at **TCS**, my **20+ projects**, **600+ LeetCode** solutions, or click the mic to talk by voice!";

function NeuralWaveCanvas({ active }) {
  const canvasRef = useRef(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let phase = 0;
    let raf;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const amp = activeRef.current ? 11 : 3.2;
      phase += activeRef.current ? 0.14 : 0.045;

      const styles = getComputedStyle(document.documentElement);
      const c1 = styles.getPropertyValue('--accent-rgb').trim() || '139, 92, 246';
      const c2 = styles.getPropertyValue('--accent2-rgb').trim() || '6, 182, 212';

      [
        { color: `rgba(${c1}, 0.88)`, freq: 0.045, offset: 0 },
        { color: `rgba(${c2}, 0.88)`, freq: 0.06, offset: 1.7 },
      ].forEach((wave) => {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const env = Math.sin((x / w) * Math.PI);
          const y =
            h / 2 + Math.sin(x * wave.freq + phase + wave.offset) * amp * env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      });

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={canvasRef} width={140} height={34} className="neural-wave-canvas" />;
}

function FormattedText({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <p>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        }
        return <span key={idx}>{part}</span>;
      })}
    </p>
  );
}

export default function SpeakWithMe() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useNexus();
  const [messages, setMessages] = useState([{ role: 'model', text: INITIAL_GREETING }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [voiceOut, setVoiceOut] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);

  const messagesContainerRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const autoSentRef = useRef(false);

  const speakOutLoud = useCallback(
    (rawText) => {
      if (!voiceOut || typeof window === 'undefined' || !window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const clean = rawText.replace(/\*\*/g, '').replace(/[#`]/g, '');
      const utter = new SpeechSynthesisUtterance(clean);
      utter.rate = 1.04;
      utter.onstart = () => setSpeaking(true);
      utter.onend = () => setSpeaking(false);
      utter.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(utter);
    },
    [voiceOut]
  );

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = useCallback(
    async (overrideText, currentMessages) => {
      const userText = (overrideText ?? input).trim();
      if (!userText || loading) return;

      soundEngine.playClick();
      setInput('');
      const baseList = currentMessages || messages;
      const nextList = [...baseList, { role: 'user', text: userText }];
      setMessages(nextList);
      setLoading(true);

      try {
        const history = baseList.slice(1).map((m) => ({ role: m.role, text: m.text }));
        const res = await fetch(`${API_URL}/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: userText, history }),
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
        speakOutLoud(data.reply);
      } catch {
        const fallbackReply = localAiFallback(userText);
        setMessages((prev) => [
          ...prev,
          { role: 'model', text: fallbackReply, local: true },
        ]);
        speakOutLoud(fallbackReply);
      } finally {
        setLoading(false);
        inputRef.current?.focus();
      }
    },
    [input, loading, messages, speakOutLoud]
  );

  // Auto-fire `?q=...` query launched from the Home Bento bar
  useEffect(() => {
    const q = searchParams.get('q');
    if (q && !autoSentRef.current) {
      autoSentRef.current = true;
      setSearchParams({}, { replace: true });
      sendMessage(q, [{ role: 'model', text: INITIAL_GREETING }]);
    }
  }, [searchParams, setSearchParams, sendMessage]);

  const toggleMic = () => {
    const SpeechRec =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SpeechRec) {
      showToast('Voice recognition requires Chrome or Edge.');
      return;
    }
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }
    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) {
        sendMessage(transcript);
      }
    };
    recognitionRef.current = rec;
    rec.start();
  };

  const exportChat = () => {
    const content = messages
      .map((m) => `[${m.role === 'user' ? 'YOU' : 'SASIKUMAR AI'}]\n${m.text}\n`)
      .join('\n---\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Sasikumar_AI_Twin_Chat.txt';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported AI conversation transcript!');
  };

  const clearChat = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setMessages([{ role: 'model', text: INITIAL_GREETING }]);
    setInput('');
  };

  const showSuggestions = messages.length <= 1 && !loading;

  return (
    <PageWrapper>
      <div className="speak-page">
        <div className="speak-content">
          <motion.div
            className="speak-header"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="section-eyebrow">
              <span className="section-eyebrow-dot" /> CHAPTER 10 // NEURAL AI TWIN v3.0
            </span>
            <h1 className="section-title">
              Converse with <em className="serif-italic gradient-text">Sasikumar AI</em>
            </h1>
            <p className="speak-desc mono">
              Gemini 2.5 Flash + Resilient Local Core · Text &amp; Voice Enabled
            </p>
          </motion.div>

          <motion.div
            className="chat-window nexus-glass"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            {/* Top Bar */}
            <div className="chat-topbar">
              <div className="chat-topbar-left">
                <div className="ai-avatar-wrap">
                  <div className="ai-avatar">
                    <FiCpu />
                  </div>
                  <span className="ai-pulse" />
                </div>
                <div className="ai-info">
                  <span className="ai-name">Sasikumar Neural Twin</span>
                  <span className="ai-status">
                    <span className="status-dot" />
                    {loading
                      ? 'Synthesizing response...'
                      : listening
                        ? 'Listening to microphone...'
                        : 'Online · Gemini 2.5 Flash'}
                  </span>
                </div>
              </div>

              <div className="chat-topbar-right">
                <NeuralWaveCanvas active={loading || speaking || listening} />

                <button
                  type="button"
                  className={`chat-util-btn ${voiceOut ? 'active' : ''}`}
                  onClick={() => {
                    const next = !voiceOut;
                    setVoiceOut(next);
                    if (!next && typeof window !== 'undefined') {
                      window.speechSynthesis?.cancel();
                      setSpeaking(false);
                    }
                    showToast(next ? 'AI Voice Replies: ENABLED' : 'AI Voice Replies: OFF');
                  }}
                  title="Toggle AI Voice Output"
                >
                  {voiceOut ? <FiVolume2 /> : <FiVolumeX />}
                </button>

                <button
                  type="button"
                  className="chat-util-btn"
                  onClick={exportChat}
                  title="Download Transcript"
                >
                  <FiDownload />
                </button>

                <button
                  type="button"
                  className="chat-util-btn danger"
                  onClick={clearChat}
                  title="Reset Conversation"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="chat-messages" ref={messagesContainerRef}>
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    className={`msg-row ${msg.role}`}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25 }}
                  >
                    {msg.role === 'model' && (
                      <div className="msg-avatar model-av">
                        <FiZap />
                      </div>
                    )}
                    <div className={`msg-bubble ${msg.role}`}>
                      <FormattedText text={msg.text} />
                      {msg.role === 'model' && (i === 0 || msg.local) && (
                        <div className="bubble-badge mono">
                          {msg.local ? 'Local Knowledge Core' : 'Gemini 2.5 Twin'}
                        </div>
                      )}
                    </div>
                    {msg.role === 'user' && (
                      <div className="msg-avatar user-av">
                        <FiUser />
                      </div>
                    )}
                  </motion.div>
                ))}

                {loading && (
                  <motion.div
                    key="typing"
                    className="msg-row model"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="msg-avatar model-av">
                      <FiZap />
                    </div>
                    <div className="msg-bubble model typing-msg">
                      <div className="typing-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Prompts */}
            <AnimatePresence>
              {showSuggestions && (
                <motion.div
                  className="suggestions-wrap"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <p className="suggestions-label mono">// SUGGESTED_INTERVIEW_PROMPTS</p>
                  <div className="suggestions-grid">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s.text}
                        type="button"
                        className="suggestion-pill"
                        onClick={() => sendMessage(s.text)}
                      >
                        <span className="pill-icon">{s.icon}</span>
                        <span>{s.text}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input Bar */}
            <div className="chat-inputbar">
              <div className="input-wrap">
                <button
                  type="button"
                  className={`mic-btn ${listening ? 'listening' : ''}`}
                  onClick={toggleMic}
                  title="Speak by voice"
                >
                  {listening ? <FiMicOff /> : <FiMic />}
                </button>
                <textarea
                  ref={inputRef}
                  className="chat-textarea"
                  placeholder={
                    listening
                      ? 'Listening... speak now...'
                      : 'Ask me anything about Sasikumar...'
                  }
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                  rows={1}
                  disabled={loading}
                />
                <button
                  type="button"
                  className="send-btn"
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || loading}
                >
                  <FiSend />
                </button>
              </div>
              <p className="input-hint mono">
                ↵ Enter to send · Shift+Enter new line · 🎙️ Mic for voice input · 🔊 Toggle spoken AI replies
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
}
