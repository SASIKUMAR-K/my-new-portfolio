import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTerminal, FiX, FiCornerDownLeft, FiTrash2 } from 'react-icons/fi';
import { PROFILE, THEMES, localAiFallback } from '../data/portfolioData';
import { useNexus } from '../context/nexusContext';
import { soundEngine } from '../utils/soundEngine';
import './TerminalDrawer.css';

const API_URL = import.meta.env.VITE_AI_API_URL || 'https://portfolio-ai-dev-murex.vercel.app';

const NEOFETCH_OUTPUT = `   ███████╗██╗  ██╗    sasikumar@nexus-os
   ██╔════╝██║ ██╔╝    ──────────────────────────────
   ███████╗█████╔╝     Role      :: System Engineer @ TCS
   ╚════██║██╔═██╗     Degree    :: B.E. EEE @ SIST (8.6 CGPA)
   ███████║██║  ██╗    Stack     :: React · FastAPI · Java · AWS
   ╚══════╝╚═╝  ╚═╝    DSA       :: 600+ LeetCode (1501 Rating)
                       Repos     :: 35+ GitHub · 20+ Live Builds
                       Tactics   :: Chess.com Elite (1326 Peak)
                       Location  :: Chennai, TN, India`;

const QUICK_CMDS = [
  'neofetch',
  'help',
  'tcs',
  'leetcode',
  'projects',
  'chess',
  'theme emerald',
  'ask What makes Sasikumar stand out?',
];

export default function TerminalDrawer() {
  const navigate = useNavigate();
  const { termOpen, setTermOpen, setTheme } = useNexus();
  const [lines, setLines] = useState([
    {
      type: 'sys',
      text: 'SASIKUMAR.NEXUS Interactive Shell v3.0 — Type "help" or click any quick chip below.',
    },
    { type: 'code', text: NEOFETCH_OUTPUT },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (termOpen) {
      const id = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [termOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, busy]);

  const append = (entry) => setLines((prev) => [...prev, entry]);

  const runCommand = async (rawCmd) => {
    const cmd = (rawCmd ?? input).trim();
    if (!cmd || busy) return;
    soundEngine.playClick();
    setInput('');
    append({ type: 'cmd', text: `sasikumar@nexus:~$ ${cmd}` });

    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setLines([{ type: 'sys', text: 'Console buffer cleared. Type "help" for available commands.' }]);
      return;
    }

    if (lower === 'help') {
      append({
        type: 'code',
        text: [
          'Available Commands:',
          '  neofetch          Display Sasikumar Nexus hardware & career telemetry',
          '  whoami / tcs      Current System Engineer @ TCS role & bio',
          '  skills            Full-stack, Cloud, IaC & Embedded skill matrix',
          '  leetcode          Live 600+ DSA breakdown & contest metrics',
          '  projects          Flagship web, AI/CNN & IoT hardware builds',
          '  chess             Chess.com Elite League stats (or open playable board)',
          '  contact / resume  Direct email, phone & Resume PDF launcher',
          '  goto <page>       Jump to home|about|skills|projects|hobbies|speak',
          '  theme <name>      Switch to quantum | emerald | solar | supernova',
          '  ask <question>    Query Sasikumar’s live Gemini 2.5 AI Twin directly!',
          '  clear             Clear terminal output',
        ].join('\n'),
      });
      return;
    }

    if (lower === 'neofetch') {
      append({ type: 'code', text: NEOFETCH_OUTPUT });
      return;
    }

    if (lower === 'whoami' || lower === 'tcs') {
      append({
        type: 'out',
        text: 'Sasikumar K — System Engineer at Tata Consultancy Services (TCS), Chennai. B.E. EEE graduate (8.6 CGPA) turned Full-Stack & Cloud Architect, 600+ LeetCode solver, former Science Club VP & ACM Technical Co-Lead, and Maatram Foundation Core Team leader.',
      });
      return;
    }

    if (lower === 'skills') {
      append({
        type: 'code',
        text: [
          'Frontend  :: React 19, JavaScript (ES6+), HTML5/CSS3, Framer Motion, Bootstrap',
          'Backend   :: FastAPI, Python, Java, Spring Boot, Django, Flask, Node.js',
          'Data      :: MySQL, MongoDB, Firebase Realtime/Firestore',
          'Cloud/IaC :: AWS, Terraform, GitHub Actions CI/CD, Docker, Vercel, Firebase',
          'AI & IoT  :: Gemini API, Deep Learning (CNN), SVM, Arduino Embedded C++',
        ].join('\n'),
      });
      return;
    }

    if (lower === 'leetcode') {
      append({
        type: 'code',
        text: [
          'LeetCode Handle :: SASIKUMAR-K (https://leetcode.com/u/SASIKUMAR-K/)',
          'Total Solved    :: 600+ Problems | Contest Rating: 1,501 | Rank: ~110,640',
          'By Language     :: Python3 (481) · Java (191) · MySQL (54)',
          'Top DSA Domains :: Arrays (344) · Strings (173) · Hash Table (143) · Math (94) · DP (47)',
        ].join('\n'),
      });
      return;
    }

    if (lower === 'projects') {
      append({
        type: 'code',
        text: [
          '01. Portfolio AI Twin + Terraform CI/CD  [React 19 · FastAPI · Gemini 2.5]',
          '02. Science Club Official Portal         [First Club Site @ SIST · Live]',
          '03. Horizon 2024 ACM Symposium           [React · Firebase · Live]',
          '04. Short Link & CGPA Calculator Suites  [4 Live Production Web Apps]',
          '05. CNN Traffic Sign + Voice Smart Car   [Deep Learning · SVM · Arduino]',
          '→ Type "goto projects" to open the interactive 3D Architecture Vault!',
        ].join('\n'),
      });
      return;
    }

    if (lower === 'chess') {
      append({
        type: 'out',
        text: 'Chess.com (@mr-sasikumar-k) :: Elite League · 419 Rapid Wins · 853 Peak Rapid · 1,326 Peak Tactics! Type "goto hobbies" to play a live Mate-in-2 Chess Tactics puzzle!',
      });
      return;
    }

    if (lower === 'contact') {
      append({
        type: 'code',
        text: `Email    :: ${PROFILE.email}\nPhone    :: ${PROFILE.phone}\nLinkedIn :: ${PROFILE.linkedin}\nGitHub   :: ${PROFILE.github}`,
      });
      return;
    }

    if (lower === 'resume') {
      window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
      append({ type: 'out', text: 'Opening /resume.pdf in a new browser tab...' });
      return;
    }

    if (lower.startsWith('theme ')) {
      const target = lower.replace('theme ', '').trim();
      const found = THEMES.find((t) => t.id === target || t.name.toLowerCase().includes(target));
      if (found) {
        setTheme(found.id);
        append({ type: 'out', text: `Reality theme switched to ${found.name} (${found.code}).` });
      } else {
        append({
          type: 'err',
          text: 'Unknown theme. Available: quantum, emerald, solar, supernova',
        });
      }
      return;
    }

    if (lower.startsWith('goto ')) {
      const dest = lower.replace('goto ', '').trim();
      const map = {
        home: '/',
        about: '/about',
        skills: '/skills',
        projects: '/projects',
        education: '/education',
        career: '/education',
        awards: '/achievements',
        achievements: '/achievements',
        leadership: '/leadership',
        hobbies: '/hobbies',
        arena: '/hobbies',
        social: '/social',
        connect: '/social',
        speak: '/speak',
        ai: '/speak',
      };
      if (map[dest]) {
        navigate(map[dest]);
        setTermOpen(false);
        append({ type: 'out', text: `Navigating to ${map[dest]}...` });
      } else {
        append({ type: 'err', text: `Unknown destination "${dest}". Try: goto projects` });
      }
      return;
    }

    if (lower.startsWith('ask ')) {
      const question = cmd.slice(4).trim();
      if (!question) {
        append({ type: 'err', text: 'Usage: ask <question for Sasikumar AI Twin>' });
        return;
      }
      setBusy(true);
      try {
        const res = await fetch(`${API_URL}/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: question, history: [] }),
        });
        if (!res.ok) throw new Error('API unavailable');
        const data = await res.json();
        append({ type: 'ai', text: `🤖 AI Twin :: ${data.reply}` });
      } catch {
        const fallback = localAiFallback(question).replace(/\*\*/g, '');
        append({ type: 'ai', text: `🤖 AI Twin (Local Core) :: ${fallback}` });
      } finally {
        setBusy(false);
      }
      return;
    }

    append({
      type: 'err',
      text: `Command not found: "${cmd}". Type "help" for commands or "ask ${cmd}" to ask the AI Twin.`,
    });
  };

  return (
    <AnimatePresence>
      {termOpen && (
        <motion.div
          className="term-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setTermOpen(false)}
        >
          <motion.div
            className="term-window"
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="term-header">
              <div className="term-dots">
                <button
                  type="button"
                  className="td-dot td-red"
                  onClick={() => setTermOpen(false)}
                  aria-label="Close terminal"
                />
                <span className="td-dot td-amber" />
                <span className="td-dot td-green" />
              </div>
              <div className="term-title mono">
                <FiTerminal /> sasikumar@nexus-os:~ (zsh)
              </div>
              <div className="term-header-actions">
                <button
                  type="button"
                  className="term-icon-btn"
                  onClick={() => runCommand('clear')}
                  title="Clear output"
                >
                  <FiTrash2 />
                </button>
                <button
                  type="button"
                  className="term-icon-btn"
                  onClick={() => setTermOpen(false)}
                  title="Close (`)"
                >
                  <FiX />
                </button>
              </div>
            </div>

            <div className="term-chips">
              {QUICK_CMDS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="term-chip mono"
                  onClick={() => runCommand(c)}
                  disabled={busy}
                >
                  $ {c}
                </button>
              ))}
            </div>

            <div className="term-body mono" ref={scrollRef}>
              {lines.map((ln, idx) => (
                <pre key={idx} className={`term-line tl-${ln.type}`}>
                  {ln.text}
                </pre>
              ))}
              {busy && <div className="term-line tl-ai">⚡ Querying Gemini 2.5 Neural Twin...</div>}
            </div>

            <form
              className="term-input-row mono"
              onSubmit={(e) => {
                e.preventDefault();
                runCommand();
              }}
            >
              <span className="term-prompt">sasikumar@nexus:~$</span>
              <input
                ref={inputRef}
                type="text"
                className="term-input mono"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Type "help", "neofetch", or "ask <question>"...'
                disabled={busy}
              />
              <button type="submit" className="term-send" disabled={!input.trim() || busy}>
                <FiCornerDownLeft />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
