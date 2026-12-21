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
  FiHome,
  FiFolder,
  FiLayers,
  FiZap,
  FiSun,
  FiMoon,
} from 'react-icons/fi';
import { CHAPTERS, THEMES } from '../data/portfolioData';
import { useNexus } from '../context/nexusContext';
import { soundEngine } from '../utils/soundEngine';
import './Navbar.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Work' },
  { to: '/education', label: 'Career' },
  { to: '/achievements', label: 'Awards' },
  { to: '/leadership', label: 'Impact' },
  { to: '/hobbies', label: 'Arena' },
  { to: '/social', label: 'Contact' },
  { to: '/speak', label: 'AI Twin', special: true },
];

const MOBILE_DOCK = [
  { to: '/', label: 'Home', icon: <FiHome /> },
  { to: '/projects', label: 'Work', icon: <FiFolder /> },
  { to: '/skills', label: 'Skills', icon: <FiLayers /> },
  { to: '/hobbies', label: 'Arena', icon: <FiZap /> },
  { to: '/speak', label: 'AI Twin', icon: <FiCpu /> },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme, cycleTheme, soundEnabled, toggleSound, setCmdOpen, setTermOpen } =
    useNexus();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const currentTheme = THEMES.find((t) => t.id === theme) || THEMES[0];
  const isDaylight = theme === 'daylight';

  return (
    <>
      <motion.div className="hud-progress-bar" style={{ scaleX }} />

      <motion.header
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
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
          <span className="logo-monogram">SK</span>
          <div className="logo-meta">
            <span className="logo-text">
              Sasikumar<span className="logo-accent">.K</span>
            </span>
            <span className="logo-sub mono">
              <span className="logo-live-dot" /> TCS · SYS ENGINEER
            </span>
          </div>
        </NavLink>

        {/* Desktop Floating Glass Dock */}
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

        {/* Right HUD Controls — Clean & Never Clipped on Mobile */}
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
            className="hud-btn hud-desktop-only"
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
            {isDaylight ? <FiSun /> : <FiMoon />}
          </button>

          <button
            type="button"
            className={`hud-btn hud-desktop-only ${soundEnabled ? 'is-on' : ''}`}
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
            aria-label="Toggle All Chapters Menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Floating Bottom App Dock */}
      <nav className="mobile-bottom-dock" aria-label="Mobile Quick Dock">
        {MOBILE_DOCK.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={() => {
              soundEngine.playClick();
              setOpen(false);
            }}
            className={({ isActive }) => `mbd-item ${isActive ? 'active' : ''}`}
          >
            <span className="mbd-icon">{item.icon}</span>
            <span className="mbd-lbl">{item.label}</span>
          </NavLink>
        ))}
        <button
          type="button"
          className={`mbd-item ${open ? 'active' : ''}`}
          onClick={() => {
            soundEngine.playClick();
            setOpen((o) => !o);
          }}
        >
          <span className="mbd-icon">{open ? <FiX /> : <FiMenu />}</span>
          <span className="mbd-lbl">Chapters</span>
        </button>
      </nav>

      {/* All-Chapters Drawer */}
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
                <span className="logo-text">
                  Sasikumar<span className="logo-accent">.K</span>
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
                  <FiCommand /> Search
                </button>
                <button
                  type="button"
                  className="mob-util-btn mono"
                  onClick={() => {
                    setOpen(false);
                    setTermOpen(true);
                  }}
                >
                  <FiTerminal /> CLI Shell
                </button>
                <button type="button" className="mob-util-btn mono" onClick={toggleSound}>
                  {soundEnabled ? <FiVolume2 /> : <FiVolumeX />} {soundEnabled ? 'Sound On' : 'Muted'}
                </button>
              </div>

              <div className="mob-themes">
                <span className="mob-theme-label mono">
                  <FiSliders /> VISUAL THEME (DARK &amp; LIGHT)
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
                        style={{
                          background: `linear-gradient(135deg, ${t.primary}, ${t.secondary})`,
                        }}
                      />
                      <span>{t.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <nav className="mob-nav">
                {CHAPTERS.map((ch) => (
                  <NavLink
                    key={ch.to}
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
                ))}
              </nav>

              <a href="/resume.pdf" target="_blank" rel="noreferrer" className="mob-resume">
                <FiDownload /> Download Resume PDF
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
