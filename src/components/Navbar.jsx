import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  FiMenu,
  FiX,
  FiTerminal,
  FiCommand,
  FiVolume2,
  FiVolumeX,
  FiSliders,
  FiDownload,
  FiCpu,
} from 'react-icons/fi';
import { CHAPTERS, THEMES } from '../data/portfolioData';
import { useNexus } from '../context/nexusContext';
import { soundEngine } from '../utils/soundEngine';
import './Navbar.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/education', label: 'Career' },
  { to: '/achievements', label: 'Awards' },
  { to: '/leadership', label: 'Lead' },
  { to: '/hobbies', label: 'Arena' },
  { to: '/social', label: 'Connect' },
  { to: '/speak', label: 'AI Twin', special: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme, cycleTheme, soundEnabled, toggleSound, setCmdOpen, setTermOpen } = useNexus();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const currentTheme = THEMES.find((t) => t.id === theme) || THEMES[0];

  return (
    <>
      <motion.div className="hud-progress-bar" style={{ scaleX }} />

      <motion.header
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Brand Identity */}
        <NavLink
          to="/"
          className="nav-logo"
          onClick={() => {
            soundEngine.playClick();
            setOpen(false);
          }}
          data-cursor="HOME"
        >
          <span className="logo-monogram syne-font">SK</span>
          <div className="logo-meta">
            <span className="logo-text mono">
              sasikumar<span className="logo-accent">.nexus</span>
            </span>
            <span className="logo-sub mono">
              <span className="logo-live-dot" /> TCS · SYS ENG
            </span>
          </div>
        </NavLink>

        {/* Floating Glass Dock */}
        <nav className="nav-dock" aria-label="Primary Navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map(({ to, label, special }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  onMouseEnter={() => soundEngine.playHover()}
                  onClick={() => soundEngine.playClick()}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'active' : ''} ${special ? 'nav-ai-pill' : ''}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="hud-active-pill"
                          className="nav-active-bg"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="nav-link-text">
                        {special && <FiCpu className="nav-ai-icon" />}
                        {label}
                      </span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right HUD Controls */}
        <div className="hud-controls">
          <button
            type="button"
            className="hud-btn hud-cmd-btn mono"
            onClick={() => {
              soundEngine.playOpen();
              setCmdOpen(true);
            }}
            title="Open Command Palette (Ctrl+K)"
            data-cursor="CTRL+K"
          >
            <FiCommand />
            <span>⌘K</span>
          </button>

          <button
            type="button"
            className="hud-btn"
            onClick={() => {
              soundEngine.playOpen();
              setTermOpen(true);
            }}
            title="Open Interactive CLI (`)"
            data-cursor="CLI"
          >
            <FiTerminal />
          </button>

          <button
            type="button"
            className="hud-btn hud-theme-btn"
            onClick={cycleTheme}
            title={`Theme: ${currentTheme.name} (Click to switch)`}
            data-cursor="THEME"
          >
            <span
              className="theme-orb"
              style={{
                background: `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.secondary})`,
              }}
            />
          </button>

          <button
            type="button"
            className={`hud-btn ${soundEnabled ? 'is-on' : ''}`}
            onClick={toggleSound}
            title={soundEnabled ? 'Mute UI Soundscape' : 'Enable UI Soundscape'}
            data-cursor="AUDIO"
          >
            {soundEnabled ? <FiVolume2 /> : <FiVolumeX />}
          </button>

          <button
            type="button"
            className="hamburger"
            onClick={() => {
              soundEngine.playClick();
              setOpen((o) => !o);
            }}
            aria-label="Toggle Menu"
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <FiX />
                </motion.span>
              ) : (
                <motion.span
                  key="m"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <FiMenu />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      {/* Mobile Cyber Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="mob-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="mob-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            >
              <div className="mob-top">
                <span className="logo-text mono">
                  sasikumar<span className="logo-accent">.nexus</span>
                </span>
                <button type="button" className="mob-close" onClick={() => setOpen(false)}>
                  <FiX />
                </button>
              </div>

              <div className="mob-quick-actions">
                <button
                  type="button"
                  className="mob-util-btn mono"
                  onClick={() => {
                    setOpen(false);
                    setCmdOpen(true);
                  }}
                >
                  <FiCommand /> Command
                </button>
                <button
                  type="button"
                  className="mob-util-btn mono"
                  onClick={() => {
                    setOpen(false);
                    setTermOpen(true);
                  }}
                >
                  <FiTerminal /> Terminal
                </button>
              </div>

              <div className="mob-themes">
                <span className="mob-theme-label mono">
                  <FiSliders /> REALITY MODE
                </span>
                <div className="mob-theme-dots">
                  {THEMES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`mob-theme-chip ${theme === t.id ? 'active' : ''}`}
                      onClick={() => setTheme(t.id)}
                    >
                      <span
                        className="theme-orb"
                        style={{ background: `linear-gradient(135deg, ${t.primary}, ${t.secondary})` }}
                      />
                      <span>{t.name.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <nav className="mob-nav">
                {CHAPTERS.map((ch, i) => (
                  <motion.div
                    key={ch.to}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <NavLink
                      to={ch.to}
                      end={ch.to === '/'}
                      onClick={() => {
                        soundEngine.playClick();
                        setOpen(false);
                      }}
                      className={({ isActive }) => (isActive ? 'mob-link active' : 'mob-link')}
                    >
                      <span className="mob-num mono">{ch.short}</span>
                      <div className="mob-link-info">
                        <span className="mob-link-title">{ch.label}</span>
                        <span className="mob-link-sub mono">{ch.subtitle}</span>
                      </div>
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <a href="/resume.pdf" target="_blank" rel="noreferrer" className="mob-resume">
                <FiDownload /> Download Resume
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
