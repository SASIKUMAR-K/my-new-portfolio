import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiUser, FiZap, FiTrash2 } from 'react-icons/fi';
import PageWrapper from '../components/PageWrapper';
import './SpeakWithMe.css';

const API_URL = import.meta.env.VITE_AI_API_URL || 'http://localhost:8000';

const SUGGESTIONS = [
  'Do you know React?',
  'Tell me about your projects',
  'What is your education background?',
  'What are your achievements?',
  'How can I contact you?',
];

export default function SpeakWithMe() {
  const [messages, setMessages] = useState([
    { role: 'model', text: "Hey! I'm Sasikumar's AI. Ask me anything about him — skills, projects, experience, or just say hi! 👋" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setLoading(true);

    try {
      const history = messages
        .slice(1) // skip the greeting
        .map(m => ({ role: m.role, text: m.text }));

      const res = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText, history }),
      });

      const data = await res.json();
      setMessages(prev => [...prev, { role: 'model', text: data.reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'model', text: "Oops! Something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const clearChat = () => {
    setMessages([{ role: 'model', text: "Hey! I'm Sasikumar's AI. Ask me anything about him — skills, projects, experience, or just say hi! 👋" }]);
  };

  return (
    <PageWrapper>
      <div className="section-wrapper speak-wrapper">
        <motion.p className="section-subtitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>// speak_with_me()</motion.p>
        <motion.h1 className="section-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          Speak <span className="gradient-text">With Me</span>
        </motion.h1>
        <motion.p className="speak-intro" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          Chat with my AI — ask anything about my skills, projects, or background.
        </motion.p>

        <motion.div className="chat-container" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>

          {/* Header */}
          <div className="chat-header">
            <div className="chat-header-left">
              <div className="chat-avatar"><FiZap /></div>
              <div>
                <p className="chat-name">Sasikumar AI</p>
                <p className="chat-status mono"><span className="status-dot" />Online</p>
              </div>
            </div>
            <button className="chat-clear-btn" onClick={clearChat} title="Clear chat"><FiTrash2 /></button>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  className={`chat-bubble-wrap ${msg.role === 'user' ? 'user' : 'model'}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {msg.role === 'model' && (
                    <div className="bubble-avatar model-avatar"><FiZap /></div>
                  )}
                  <div className={`chat-bubble ${msg.role}`}>
                    {msg.text}
                  </div>
                  {msg.role === 'user' && (
                    <div className="bubble-avatar user-avatar"><FiUser /></div>
                  )}
                </motion.div>
              ))}

              {loading && (
                <motion.div className="chat-bubble-wrap model" initial={{ opacity: 0 }} animate={{ opacity: 1 }} key="typing">
                  <div className="bubble-avatar model-avatar"><FiZap /></div>
                  <div className="chat-bubble model typing-bubble">
                    <span /><span /><span />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div className="chat-suggestions">
              {SUGGESTIONS.map((s, i) => (
                <motion.button
                  key={i}
                  className="suggestion-chip"
                  onClick={() => sendMessage(s)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {s}
                </motion.button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="chat-input-row">
            <textarea
              className="chat-input"
              placeholder="Ask me anything..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              rows={1}
              disabled={loading}
            />
            <motion.button
              className="chat-send-btn"
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
            >
              <FiSend />
            </motion.button>
          </div>
          <p className="chat-note mono">Temporary chat — clears on refresh</p>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
