import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiArrowRight, FiCommand, FiTerminal, FiCpu, FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { CHAPTERS, PROFILE } from '../data/portfolioData';
import { useNexus } from '../context/nexusContext';
import { soundEngine } from '../utils/soundEngine';
import './ChapterFooter.css';

export default function ChapterFooter() {
  const location = useLocation();
  const { setCmdOpen, setTermOpen } = useNexus();
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('IST UTC+5:30');
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const currentIdx = CHAPTERS.findIndex((c) => c.to === location.pathname);
  const nextChapter = CHAPTERS[(currentIdx + 1) % CHAPTERS.length] || CHAPTERS[1];

  return (
    <footer className="chapter-footer">
      <div className="cf-inner">
        <Link
          to={nextChapter.to}
          className="cf-next-portal"
          onClick={() => soundEngine.playClick()}
          data-cursor="NEXT CHAPTER"
        >
          <div className="cf-next-meta">
            <span className="cf-eyebrow mono">
              CONTINUE JOURNEY // CHAPTER {nextChapter.short}
            </span>
            <h3 className="cf-next-title">
              {nextChapter.label} <span className="gradient-text">— {nextChapter.subtitle}</span>
            </h3>
          </div>
          <div className="cf-next-arrow">
            <FiArrowRight />
          </div>
        </Link>

        <div className="cf-telemetry-bar">
          <div className="cf-left mono">
            <span className="cf-live-dot" />
            <span>CHENNAI, IN · {istTime} IST</span>
            <span className="cf-sep">|</span>
            <span>SASIKUMAR K · TCS SYSTEM ENGINEER</span>
          </div>

          <div className="cf-actions">
            <button
              type="button"
              className="cf-chip mono"
              onClick={() => {
                soundEngine.playOpen();
                setCmdOpen(true);
              }}
            >
              <FiCommand /> ⌘K Palette
            </button>
            <button
              type="button"
              className="cf-chip mono"
              onClick={() => {
                soundEngine.playOpen();
                setTermOpen(true);
              }}
            >
              <FiTerminal /> ` CLI
            </button>
            {location.pathname !== '/speak' && (
              <Link to="/speak" className="cf-chip cf-ai-chip mono" onClick={() => soundEngine.playClick()}>
                <FiCpu /> Ask AI Twin
              </Link>
            )}
          </div>

          <div className="cf-socials">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">
              <SiLeetcode />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
