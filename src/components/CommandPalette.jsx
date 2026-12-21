import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSearch,
  FiCompass,
  FiSliders,
  FiZap,
  FiExternalLink,
  FiTerminal,
  FiCopy,
  FiDownload,
  FiVolume2,
  FiCornerDownLeft,
} from 'react-icons/fi';
import { CHAPTERS, THEMES, PROFILE } from '../data/portfolioData';
import { useNexus } from '../context/nexusContext';
import { soundEngine } from '../utils/soundEngine';
import './CommandPalette.css';

export default function CommandPalette() {
  const navigate = useNavigate();
  const {
    cmdOpen,
    setCmdOpen,
    setTermOpen,
    setTheme,
    toggleSound,
    soundEnabled,
    showToast,
  } = useNexus();

  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(
    () => [
      ...CHAPTERS.map((ch) => ({
        id: `nav-${ch.to}`,
        group: 'Navigate Chapters',
        icon: <FiCompass />,
        title: `${ch.short} · ${ch.label}`,
        subtitle: ch.subtitle,
        keywords: `${ch.label} ${ch.subtitle} page goto`,
        run: () => navigate(ch.to),
      })),
      {
        id: 'act-terminal',
        group: 'System Actions',
        icon: <FiTerminal />,
        title: 'Launch Interactive CLI Terminal (`)',
        subtitle: 'Run neofetch, inspect specs, or query AI Twin via CLI',
        keywords: 'terminal cli shell console bash neofetch',
        run: () => setTermOpen(true),
      },
      {
        id: 'act-copy-email',
        group: 'System Actions',
        icon: <FiCopy />,
        title: `Copy Email (${PROFILE.email})`,
        subtitle: 'Copy direct email address to clipboard',
        keywords: 'email contact hire copy mail',
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          soundEngine.playSuccess();
          showToast(`Copied ${PROFILE.email}`);
        },
      },
      {
        id: 'act-resume',
        group: 'System Actions',
        icon: <FiDownload />,
        title: 'Open / Download Resume PDF',
        subtitle: 'View official curriculum vitae in a new tab',
        keywords: 'resume cv pdf download hire',
        run: () => window.open('/resume.pdf', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-sound',
        group: 'System Actions',
        icon: <FiVolume2 />,
        title: soundEnabled ? 'Mute UI Acoustic Soundscape' : 'Enable UI Acoustic Soundscape',
        subtitle: 'Toggle procedural Web Audio feedback',
        keywords: 'sound audio mute volume sfx',
        run: () => toggleSound(),
      },
      ...THEMES.map((t) => ({
        id: `theme-${t.id}`,
        group: 'Reality Modes',
        icon: <FiSliders />,
        title: `Switch Theme → ${t.name}`,
        subtitle: t.desc,
        keywords: `theme color mode ${t.name} ${t.id}`,
        run: () => setTheme(t.id),
      })),
      {
        id: 'ext-github',
        group: 'External Portals',
        icon: <FiExternalLink />,
        title: 'GitHub (@SASIKUMAR-K)',
        subtitle: '35+ open-source repositories & CI/CD pipelines',
        keywords: 'github code repos open source',
        run: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'ext-leetcode',
        group: 'External Portals',
        icon: <FiZap />,
        title: 'LeetCode Profile (600+ Solved · 1501 Rating)',
        subtitle: '481 Python · 191 Java · 54 SQL problems solved',
        keywords: 'leetcode dsa algorithms coding rank',
        run: () => window.open(PROFILE.leetcode, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'ext-linkedin',
        group: 'External Portals',
        icon: <FiExternalLink />,
        title: 'LinkedIn (System Engineer @ TCS)',
        subtitle: '2,060+ followers · Professional network',
        keywords: 'linkedin tcs career profile',
        run: () => window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ],
    [navigate, setTermOpen, soundEnabled, toggleSound, setTheme, showToast]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (cmdOpen) {
      const id = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [cmdOpen]);

  const activeIdx = filtered.length > 0 ? Math.min(selectedIdx, filtered.length - 1) : 0;

  const closePalette = () => {
    setCmdOpen(false);
    setQuery('');
    setSelectedIdx(0);
  };

  const executeItem = (item) => {
    if (!item) return;
    soundEngine.playClick();
    closePalette();
    item.run();
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) {
        setSelectedIdx((i) => (i + 1) % filtered.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) {
        setSelectedIdx((i) => (i - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault();
      executeItem(filtered[activeIdx]);
    }
  };

  return (
    <AnimatePresence>
      {cmdOpen && (
        <motion.div
          className="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closePalette}
        >
          <motion.div
            className="cmd-modal"
            initial={{ opacity: 0, scale: 0.94, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={onKeyDown}
          >
            <div className="cmd-search-bar">
              <FiSearch className="cmd-search-icon" />
              <input
                ref={inputRef}
                type="text"
                className="cmd-input"
                placeholder="Type a command, chapter, theme, or action..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIdx(0);
                }}
              />
              <button type="button" className="cmd-esc mono" onClick={closePalette}>
                ESC
              </button>
            </div>

            <div className="cmd-list">
              {filtered.length === 0 ? (
                <div className="cmd-empty mono">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const showGroup = idx === 0 || filtered[idx - 1].group !== item.group;
                  return (
                    <div key={item.id}>
                      {showGroup && <div className="cmd-group-label mono">{item.group}</div>}
                      <button
                        type="button"
                        className={`cmd-item ${idx === activeIdx ? 'selected' : ''}`}
                        onMouseEnter={() => setSelectedIdx(idx)}
                        onClick={() => executeItem(item)}
                      >
                        <span className="cmd-item-icon">{item.icon}</span>
                        <div className="cmd-item-body">
                          <span className="cmd-item-title">{item.title}</span>
                          <span className="cmd-item-sub">{item.subtitle}</span>
                        </div>
                        <span className="cmd-item-enter mono">
                          <FiCornerDownLeft />
                        </span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="cmd-footer mono">
              <span>↑↓ Navigate</span>
              <span>↵ Execute</span>
              <span>` Open CLI</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
