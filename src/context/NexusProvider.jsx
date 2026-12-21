import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NexusContext } from './nexusContext';
import { THEMES } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function NexusProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try {
      return localStorage.getItem('nexus_theme') || 'quantum';
    } catch {
      return 'quantum';
    }
  });

  const [soundEnabled, setSoundEnabled] = useState(() => soundEngine.enabled);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [termOpen, setTermOpen] = useState(false);
  const [booted, setBooted] = useState(() => {
    try {
      return sessionStorage.getItem('nexus_booted') === '1';
    } catch {
      return false;
    }
  });
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const setTheme = useCallback(
    (nextId) => {
      setThemeState(nextId);
      try {
        localStorage.setItem('nexus_theme', nextId);
      } catch {
        // ignore
      }
      document.documentElement.setAttribute('data-theme', nextId);
      soundEngine.playClick();
      const found = THEMES.find((t) => t.id === nextId);
      if (found) showToast(`Reality Mode → ${found.name}`);
    },
    [showToast]
  );

  const cycleTheme = useCallback(() => {
    const idx = THEMES.findIndex((t) => t.id === theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    setTheme(next.id);
  }, [theme, setTheme]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      showToast(next ? 'Acoustic HUD Audio: ONLINE' : 'Acoustic HUD Audio: MUTED');
      return next;
    });
  }, [showToast]);

  const dismissBoot = useCallback(() => {
    setBooted(true);
    try {
      sessionStorage.setItem('nexus_booted', '1');
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Global keyboard shortcuts: Ctrl/Cmd+K for Command Palette, ` (backtick) outside inputs for CLI Terminal
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => {
          if (!prev) soundEngine.playOpen();
          return !prev;
        });
        return;
      }
      const tag = document.activeElement?.tagName?.toLowerCase();
      const isInput = tag === 'input' || tag === 'textarea' || document.activeElement?.isContentEditable;
      if (!isInput && e.key === '`' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setTermOpen((prev) => {
          if (!prev) soundEngine.playOpen();
          return !prev;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <NexusContext.Provider
      value={{
        theme,
        setTheme,
        cycleTheme,
        soundEnabled,
        toggleSound,
        cmdOpen,
        setCmdOpen,
        termOpen,
        setTermOpen,
        booted,
        dismissBoot,
        showToast,
      }}
    >
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="nexus-toast"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.22 }}
          >
            <span className="nexus-toast-dot" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </NexusContext.Provider>
  );
}
