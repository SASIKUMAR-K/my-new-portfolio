import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiUser, FiZap, FiTrash2, FiCpu } from 'react-icons/fi';
import PageWrapper from '../components/PageWrapper';
import './SpeakWithMe.css';

const API_URL = import.meta.env.VITE_AI_API_URL || 'https://portfolio-ai-dev-murex.vercel.app';

const SUGGESTIONS = [
  { icon: '⚛️', text: 'Do you know React?' },
  { icon: '🚀', text: 'Tell me about your projects' },
  { icon: '🎓', text: 'What is your education?' },
  { icon: '🏆', text: 'What are your achievements?' },
  { icon: '🤝', text: 'How can I contact you?' },
  { icon: '♟️', text: 'What are your hobbies?' },
];

function TypingDots() {
  return (
    <div className="typing-dots">
      <span /><span /><span />
    </div>
  );
}

export default function SpeakWithMe() {
  const [messages, setMessages] = useState([
    { role: 'model', text: "Hey! I'm Sasikumar's AI twin 🤖\nAsk me anything about him — skills, projects, experience, or just say hi!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Only scroll inside the chat container, not the page
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userText = (text || input).trim();
    if (!userText || loading) return;

    setInput('');
    const newMessages = [...messages, { role: 'user', text: userText }];
    setMessages(newMessages);
    setLoading(true);

    try {
      // history = all messages except the first greeting
      const history = messages.slice(1).map(m => ({ role: m.role, text: m.text }));

      const res = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText, history }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'model', text: data.reply }]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting right now. Please try again in a moment! 🔄" }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const clearChat = () => {
    setMessages([{ role: 'model', text: "Hey! I'm Sasikumar's AI twin 🤖\nAsk me anything about him — skills, projects, experience, or just say hi!" }]);
    setInput('');
  };

  const showSuggestions = messages.length <= 1 && !loading;

  return (
    <PageWrapper>
      <div className="speak-page">

        {/* Background effects */}
        <div className="speak-bg">
          <div className="speak-orb orb-1" />
          <div className="speak-orb orb-2" />
          <div className="speak-grid" />
        </div>

        <div className="speak-content">
          {/* Header */}
          <motion.div className="speak-header" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="section-subtitle mono">// speak_with_me()</p>
            <h1 className="section-title">
              Chat with my <span className="gradient-text">AI Twin</span>
            </h1>
            <p className="speak-desc">
              Powered by Gemini · Ask anything about Sasikumar
            </p>
          </motion.div>

          {/* Chat window */}
          <motion.div className="chat-window" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>

            {/* Chat top bar */}
            <div className="chat-topbar">
              <div className="chat-topbar-left">
                <div className="ai-avatar-wrap">
                  <div className="ai-avatar">
                    <FiCpu />
                  </div>
                  <span className="ai-pulse" />
                </div>
                <div className="ai-info">
                  <span className="ai-name">Sasikumar AI</span>
                  <span className="ai-status">
                    <span className="status-dot" />
                    Online · Gemini 2.5 Flash
                  </span>
                </div>
              </div>
              <div className="chat-topbar-right">
                <span className="chat-badge mono">AI</span>
                <button className="clear-btn" onClick={clearChat} title="Clear chat">
                  <FiTrash2 />
                </button>
              </div>
            </div>

            {/* Messages area */}
            <div className="chat-messages" ref={messagesContainerRef}>
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    className={`msg-row ${msg.role}`}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  >
                    {msg.role === 'model' && (
                      <div className="msg-avatar model-av"><FiZap /></div>
                    )}
                    <div className={`msg-bubble ${msg.role}`}>
                      <p>{msg.text}</p>
                      {msg.role === 'model' && i === 0 && (
                        <div className="bubble-badge mono">AI Twin</div>
                      )}
                    </div>
                    {msg.role === 'user' && (
                      <div className="msg-avatar user-av"><FiUser /></div>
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
                    <div className="msg-avatar model-av"><FiZap /></div>
                    <div className="msg-bubble model typing-msg">
                      <TypingDots />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            <AnimatePresence>
              {showSuggestions && (
                <motion.div
                  className="suggestions-wrap"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <p className="suggestions-label mono">// quick_questions</p>
                  <div className="suggestions-grid">
                    {SUGGESTIONS.map((s, i) => (
                      <motion.button
                        key={i}
                        className="suggestion-pill"
                        onClick={() => sendMessage(s.text)}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                        whileHover={{ scale: 1.04, y: -2 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        <span className="pill-icon">{s.icon}</span>
                        <span>{s.text}</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input bar */}
            <div className="chat-inputbar">
              <div className="input-wrap">
                <textarea
                  ref={inputRef}
                  className="chat-textarea"
                  placeholder="Ask me anything about Sasikumar..."
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  rows={1}
                  disabled={loading}
                />
                <motion.button
                  className="send-btn"
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || loading}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <FiSend />
                </motion.button>
              </div>
              <p className="input-hint mono">↵ Enter to send · Shift+Enter for new line · Clears on refresh</p>
            </div>

          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
}
