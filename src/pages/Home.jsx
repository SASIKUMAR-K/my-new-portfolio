import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import {
  FiArrowRight,
  FiGithub,
  FiLinkedin,
  FiDownload,
  FiCode,
  FiCpu,
  FiZap,
  FiTerminal,
  FiLayers,
  FiSend,
  FiAward,
  FiExternalLink,
  FiBriefcase,
} from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import profileImg from '../assets/profile.jpg';
import PageWrapper from '../components/PageWrapper';
import { DEV_PROJECTS, PROFILE } from '../data/portfolioData';
import { useNexus } from '../context/nexusContext';
import { soundEngine } from '../utils/soundEngine';
import './Home.css';

const ROLES = [
  'System Engineer @ TCS',
  'Full-Stack & Cloud Architect',
  '600+ LeetCode Problem Solver',
  'AI & IoT Systems Innovator',
];

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#⚡∆◊';

function ScrambleName({ text }) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef(null);

  const triggerScramble = () => {
    let iter = 0;
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < iter) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );
      iter += 0.45;
      if (iter >= text.length) {
        clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 32);
  };

  useEffect(() => {
    triggerScramble();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span
      className="name-highlight syne-font"
      onMouseEnter={() => {
        soundEngine.playHover();
        triggerScramble();
      }}
      data-cursor="DECODE"
    >
      {display}
    </span>
  );
}

function TypeWriter({ words }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    const speed = deleting ? 36 : 75;
    const timeout = setTimeout(() => {
      if (!deleting && text === word) {
        setTimeout(() => setDeleting(true), 1900);
        return;
      }
      if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => i + 1);
        return;
      }
      setText((prev) => (deleting ? prev.slice(0, -1) : word.slice(0, prev.length + 1)));
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words]);

  return (
    <span className="typewriter mono">
      {text}
      <span className="cursor-blink">▋</span>
    </span>
  );
}

function HologramTilt({ children }) {
  const ref = useRef(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 210, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 210, damping: 22 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouse = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    rotateX.set(-(e.clientY - cy) / 16);
    rotateY.set((e.clientX - cx) / 16);
    setGlare({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      opacity: 0.25,
    });
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
    setGlare((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <motion.div
      ref={ref}
      className="holo-tilt-stage"
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
    >
      <div
        className="holo-glare"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.35), transparent 60%)`,
        }}
      />
      {children}
    </motion.div>
  );
}

const ARCH_LAYERS = [
  {
    id: 'ui',
    code: 'LAYER 01',
    title: 'Reactive Spatial Frontend',
    stack: ['React 19', 'Framer Motion', 'JavaScript ES6+', 'Canvas 2D/3D', 'Responsive CSS'],
    detail:
      'Crafting 60fps interactive interfaces, glassmorphic design systems, custom physics cursors, and zero-latency state architectures.',
  },
  {
    id: 'api',
    code: 'LAYER 02',
    title: 'High-Throughput APIs & AI',
    stack: ['FastAPI', 'Spring Boot', 'Django / Flask', 'Gemini 2.5 Flash', 'REST Microservices'],
    detail:
      'Designing async Python & Java enterprise backends, LLM-orchestrated AI Twin endpoints, and secure authentication pipelines.',
  },
  {
    id: 'cloud',
    code: 'LAYER 03',
    title: 'Cloud, Data & IaC Pipelines',
    stack: ['Terraform', 'GitHub Actions CI/CD', 'AWS', 'Firebase', 'MySQL & MongoDB'],
    detail:
      'Automating multi-environment Dev/Prod deployments, semantic releases, and resilient relational + NoSQL storage layers.',
  },
  {
    id: 'iot',
    code: 'LAYER 04',
    title: 'Silicon, IoT & Deep Learning',
    stack: ['Arduino C++', 'CNN Computer Vision', 'SVM Speech ML', 'Sensors & Actuators'],
    detail:
      'Rooted in B.E. EEE — bridging machine learning classifiers directly with physical microcontrollers, robotics, and safety systems.',
  },
];

const TICKER_ITEMS = [
  'SYSTEM ENGINEER @ TCS',
  '600+ LEETCODE SOLVED',
  'REACT 19 + FASTAPI',
  'TERRAFORM IaC + CI/CD',
  'GEMINI 2.5 AI TWIN',
  'JAVA & SPRING BOOT',
  'MYSQL · MONGODB · FIREBASE',
  'CNN DEEP LEARNING & ARDUINO IOT',
  '35+ GITHUB REPOSITORIES',
  'NPTEL DOMAIN SCHOLAR & STAR',
];

const AI_QUICK_PROMPTS = [
  'Why is Sasikumar a great engineering hire?',
  'Tell me about your System Engineer role at TCS',
  'How did you build this AI Twin + CI/CD pipeline?',
  'What are your proudest projects & LeetCode stats?',
];

export default function Home() {
  const navigate = useNavigate();
  const { setTermOpen } = useNexus();
  const [activeLayer, setActiveLayer] = useState(0);
  const [aiPrompt, setAiPrompt] = useState('');

  const launchAiQuestion = (q) => {
    const clean = (q || aiPrompt).trim();
    soundEngine.playClick();
    if (clean) {
      navigate(`/speak?q=${encodeURIComponent(clean)}`);
    } else {
      navigate('/speak');
    }
  };

  return (
    <PageWrapper>
      <div className="home-master">
        {/* Ambient Aurora */}
        <div className="aurora">
          <div className="aurora-blob a1" />
          <div className="aurora-blob a2" />
          <div className="aurora-blob a3" />
        </div>

        {/* ══════════════ HERO SECTION ══════════════ */}
        <section className="hero-stage">
          <div className="home-content">
            <motion.div
              className="home-badge mono"
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 }}
            >
              <span className="badge-dot" />
              <span>SYSTEM ENGINEER @ TCS</span>
              <span className="badge-sep">·</span>
              <span className="badge-loc">CHENNAI, INDIA</span>
            </motion.div>

            <motion.div
              className="home-greeting mono"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
            >
              // NEXUS_IDENTITY :: ARCHITECTING DIGITAL REALITIES
            </motion.div>

            <motion.h1
              className="home-name"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
            >
              <span className="home-name-pre">Hi, I&rsquo;m</span>
              <ScrambleName text="Sasikumar K" />
            </motion.h1>

            <motion.div
              className="home-role"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36 }}
            >
              <span className="role-prefix mono">sasikumar@tcs:~$</span>
              <TypeWriter words={ROLES} />
            </motion.div>

            <motion.p
              className="home-desc"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.46 }}
            >
              System Engineer at <strong>Tata Consultancy Services</strong> &amp; B.E. EEE graduate (8.6 CGPA) fusing hardware-grade precision with modern full-stack, cloud IaC, AI agents, and <strong>600+ algorithmic solutions</strong>.
            </motion.p>

            <motion.div
              className="home-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.56 }}
            >
              <Link
                to="/projects"
                className="btn-primary"
                onClick={() => soundEngine.playClick()}
                data-cursor="VAULT"
              >
                <span className="btn-bg" />
                <span>Explore Projects</span>
                <FiArrowRight />
              </Link>

              <Link
                to="/speak"
                className="btn-secondary btn-ai-glow"
                onClick={() => soundEngine.playClick()}
                data-cursor="AI TWIN"
              >
                <FiCpu /> Talk to AI Twin
              </Link>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  soundEngine.playOpen();
                  setTermOpen(true);
                }}
                data-cursor="SHELL"
              >
                <FiTerminal /> CLI
              </button>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                data-cursor="PDF"
              >
                <FiDownload /> Resume
              </a>
            </motion.div>

            <motion.div
              className="home-socials"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.68 }}
            >
              {[
                { icon: <FiGithub />, href: PROFILE.github, label: 'GitHub · 35+ Repos' },
                { icon: <FiLinkedin />, href: PROFILE.linkedin, label: 'LinkedIn · 2K+' },
                { icon: <SiLeetcode />, href: PROFILE.leetcode, label: 'LeetCode · 600+' },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                  whileHover={{ y: -3, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {s.icon} <span>{s.label}</span>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — 3D Gyroscopic Hologram Core */}
          <motion.div
            className="home-visual"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <HologramTilt>
              <div className="avatar-scene">
                <div className="orbit orbit-outer">
                  <div className="orbit-dot od-1" />
                </div>
                <div className="orbit orbit-mid">
                  <div className="orbit-dot od-2" />
                </div>
                <div className="radar-sweep" />

                <div className="holo-portrait-card">
                  <div className="hex-frame">
                    <div className="hex-inner">
                      <img src={profileImg} alt="Sasikumar K" className="avatar-img" />
                      <div className="avatar-scanlines" />
                    </div>
                  </div>
                  <div className="holo-id-strip mono">
                    <span className="holo-id-dot" /> ID // SK-NEXUS-01
                  </div>
                </div>

                <motion.div
                  className="tech-badge tb-1"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <FiBriefcase /> TCS · System Eng
                </motion.div>
                <motion.div
                  className="tech-badge tb-2"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <SiLeetcode /> 600+ · 1501 Elo
                </motion.div>
                <motion.div
                  className="tech-badge tb-3"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <FiCpu /> AI + IoT Core
                </motion.div>
                <motion.div
                  className="tech-badge tb-4"
                  animate={{ y: [0, 7, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <FiCode /> 35+ Repos
                </motion.div>
              </div>
            </HologramTilt>
          </motion.div>
        </section>

        {/* ══════════════ INFINITE KINETIC TECH TICKER ══════════════ */}
        <div className="nexus-ticker-wrap" aria-hidden="true">
          <div className="nexus-ticker">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span key={idx} className="ticker-item mono">
                <span className="ticker-diamond">◆</span> {item}
              </span>
            ))}
          </div>
        </div>

        {/* ══════════════ BENTO COMMAND DECK ══════════════ */}
        <section className="bento-deck">
          <div className="bento-header">
            <div>
              <span className="section-eyebrow">
                <span className="section-eyebrow-dot" /> COMMAND TELEMETRY
              </span>
              <h2 className="bento-heading">
                Full-Spectrum <span className="gradient-text">Engineering Matrix</span>
              </h2>
            </div>
            <p className="bento-sub mono">
              Interactive overview · Click any module to drill deeper
            </p>
          </div>

          <div className="bento-grid">
            {/* TILE 1: Interactive 4-Layer System Architecture */}
            <div className="bento-card bento-arch">
              <div className="bc-topline mono">
                <span>
                  <FiLayers /> // ARCHITECTURE_STACK
                </span>
                <span className="bc-live">SILICON → CLOUD</span>
              </div>
              <h3>End-to-End Systems Builder</h3>

              <div className="arch-selector">
                {ARCH_LAYERS.map((layer, i) => (
                  <button
                    key={layer.id}
                    type="button"
                    className={`arch-pill ${activeLayer === i ? 'active' : ''}`}
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveLayer(i);
                    }}
                  >
                    <span className="arch-code mono">{layer.code}</span>
                    <span className="arch-name">{layer.title}</span>
                  </button>
                ))}
              </div>

              <motion.div
                key={ARCH_LAYERS[activeLayer].id}
                className="arch-detail-box"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <p>{ARCH_LAYERS[activeLayer].detail}</p>
                <div className="arch-tags">
                  {ARCH_LAYERS[activeLayer].stack.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* TILE 2: LeetCode 600+ Radial Analytics */}
            <div className="bento-card bento-dsa">
              <div className="bc-topline mono">
                <span>
                  <SiLeetcode /> // ALGORITHMIC_CORE
                </span>
                <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" className="bc-ext">
                  Verify <FiExternalLink />
                </a>
              </div>

              <div className="dsa-ring-row">
                <div className="dsa-svg-wrap">
                  <svg viewBox="0 0 120 120" className="dsa-svg">
                    <circle cx="60" cy="60" r="50" className="dsa-track" />
                    <motion.circle
                      cx="60"
                      cy="60"
                      r="50"
                      className="dsa-progress"
                      initial={{ strokeDashoffset: 314 }}
                      whileInView={{ strokeDashoffset: 44 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: 'easeOut' }}
                    />
                  </svg>
                  <div className="dsa-center">
                    <span className="dsa-big">600+</span>
                    <span className="dsa-lbl mono">SOLVED</span>
                  </div>
                </div>

                <div className="dsa-metrics">
                  <div className="dsa-metric">
                    <span className="dm-val">1,501</span>
                    <span className="dm-key mono">Contest Rating</span>
                  </div>
                  <div className="dsa-metric">
                    <span className="dm-val">481</span>
                    <span className="dm-key mono">Python3 Solved</span>
                  </div>
                  <div className="dsa-metric">
                    <span className="dm-val">191</span>
                    <span className="dm-key mono">Java Solved</span>
                  </div>
                </div>
              </div>

              <Link to="/skills" className="bc-footer-link mono" onClick={() => soundEngine.playClick()}>
                Inspect Full DSA &amp; Skill Radar <FiArrowRight />
              </Link>
            </div>

            {/* TILE 3: Career & Academic Pedigree */}
            <div className="bento-card bento-career">
              <div className="bc-topline mono">
                <span>
                  <FiBriefcase /> // TRAJECTORY
                </span>
                <span className="bc-live">ACTIVE</span>
              </div>
              <div className="career-mini-timeline">
                <div className="cmt-item">
                  <span className="cmt-dot live" />
                  <div>
                    <h4>System Engineer — TCS</h4>
                    <p className="mono">Tata Consultancy Services · Chennai</p>
                  </div>
                </div>
                <div className="cmt-item">
                  <span className="cmt-dot" />
                  <div>
                    <h4>B.E. EEE — 8.6 CGPA</h4>
                    <p className="mono">Sathyabama Institute (2021–2025)</p>
                  </div>
                </div>
                <div className="cmt-item">
                  <span className="cmt-dot" />
                  <div>
                    <h4>NPTEL Domain Scholar &amp; Star</h4>
                    <p className="mono">7 CS &amp; Cloud Certifications</p>
                  </div>
                </div>
              </div>
              <Link to="/education" className="bc-footer-link mono" onClick={() => soundEngine.playClick()}>
                View Full Career &amp; Credentials <FiArrowRight />
              </Link>
            </div>

            {/* TILE 4: Featured Shipments */}
            <div className="bento-card bento-shipments">
              <div className="bc-topline mono">
                <span>
                  <FiZap /> // FLAGSHIP_BUILDS
                </span>
                <span>20+ APPS · 35+ REPOS</span>
              </div>
              <div className="mini-proj-list">
                {DEV_PROJECTS.slice(0, 3).map((p) => (
                  <div key={p.title} className="mini-proj-row">
                    <div>
                      <h4>{p.title}</h4>
                      <span className="mono">{p.tags.slice(0, 3).join(' · ')}</span>
                    </div>
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="mini-proj-live mono"
                      >
                        LIVE ↗
                      </a>
                    )}
                  </div>
                ))}
              </div>
              <Link to="/projects" className="bc-footer-link mono" onClick={() => soundEngine.playClick()}>
                Open 3D Project X-Ray Vault <FiArrowRight />
              </Link>
            </div>

            {/* TILE 5: Interactive Arena Teaser */}
            <div className="bento-card bento-arena">
              <div className="bc-topline mono">
                <span>
                  <FiAward /> // INTERACTIVE_ARENA
                </span>
                <span className="bc-live">PLAYABLE</span>
              </div>
              <h3>Think Fast. Play Live.</h3>
              <p className="arena-p">
                Challenge Sasikumar&rsquo;s <strong>1,326 Tactics Chess Puzzle</strong> on a real playable board or test your reaction speed in the <strong>Shuttle Smash Reflex Court</strong>.
              </p>
              <Link to="/hobbies" className="arena-cta mono" onClick={() => soundEngine.playClick()}>
                ♟️ Enter Playable Arena 🏸 <FiArrowRight />
              </Link>
            </div>

            {/* TILE 6 (Full Width): Instant AI Twin Launcher */}
            <div className="bento-card bento-ai-bar">
              <div className="ai-bar-left">
                <div className="ai-orb-icon">
                  <FiCpu />
                </div>
                <div>
                  <span className="mono ai-bar-tag">GEMINI 2.5 FLASH · VOICE &amp; TEXT</span>
                  <h3>Ask Sasikumar&rsquo;s AI Twin Anything</h3>
                </div>
              </div>

              <div className="ai-bar-right">
                <form
                  className="ai-quick-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    launchAiQuestion();
                  }}
                >
                  <input
                    type="text"
                    placeholder="Ask about my TCS role, projects, LeetCode, or availability..."
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                  />
                  <button type="submit" aria-label="Ask AI Twin">
                    <FiSend /> Ask AI
                  </button>
                </form>

                <div className="ai-prompt-chips">
                  {AI_QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="ai-mini-chip mono"
                      onClick={() => launchAiQuestion(q)}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
