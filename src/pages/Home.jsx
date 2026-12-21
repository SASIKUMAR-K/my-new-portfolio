import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import {
  FiArrowRight,
  FiGithub,
  FiLinkedin,
  FiDownload,
  FiCpu,
  FiTerminal,
  FiSend,
  FiExternalLink,
  FiBriefcase,
  FiMapPin,
  FiLayers,
  FiZap,
} from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import profileImg from '../assets/profile.jpg';
import PageWrapper from '../components/PageWrapper';
import ProjectVisual from '../components/ProjectVisual';
import { DEV_PROJECTS, PROFILE } from '../data/portfolioData';
import { useNexus } from '../context/nexusContext';
import { soundEngine } from '../utils/soundEngine';
import './Home.css';

const ROLES = [
  'System Engineer @ Tata Consultancy Services',
  'Full-Stack & Cloud Systems Architect',
  '600+ LeetCode Algorithmic Problem Solver',
  'AI Agents & Embedded IoT Builder',
];

function TypeWriter({ words }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    const speed = deleting ? 32 : 68;
    const timeout = setTimeout(() => {
      if (!deleting && text === word) {
        setTimeout(() => setDeleting(true), 2000);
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

function CollectorDossierCard() {
  const ref = useRef(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 24 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 24 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const onMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    rotateX.set(-(e.clientY - cy) / 22);
    rotateY.set((e.clientX - cx) / 22);
    setGlare({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      opacity: 0.22,
    });
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setGlare((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <motion.div
      ref={ref}
      className="collector-card nexus-glass"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
    >
      <div
        className="collector-glare"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.45), transparent 60%)`,
        }}
      />

      <div className="cc-topbar mono">
        <span className="cc-live">
          <span className="cc-dot" /> VERIFIED ENGINEER PASS
        </span>
        <span className="cc-serial">SK // 2026</span>
      </div>

      <div className="cc-photo-wrap">
        <img src={profileImg} alt="Sasikumar K" className="cc-photo" />
        <div className="cc-photo-badge mono">
          <FiMapPin /> Chennai, India · 13.08°N
        </div>
      </div>

      <div className="cc-identity">
        <div className="cc-name-row">
          <div>
            <h3>Sasikumar K</h3>
            <p className="cc-role">
              <FiBriefcase /> System Engineer @ <strong>TCS</strong>
            </p>
          </div>
          <span className="cc-elo mono">1501 ELO</span>
        </div>

        <div className="cc-domains">
          <span className="cc-chip mono">React 19 · FastAPI</span>
          <span className="cc-chip mono">Java · AWS · IaC</span>
          <span className="cc-chip mono">AI &amp; IoT Core</span>
        </div>
      </div>
    </motion.div>
  );
}

const ARCH_LAYERS = [
  {
    id: 'silicon',
    num: '01',
    title: 'Silicon & Edge ML',
    sub: 'Hardware Determinism',
    stack: ['Arduino C++', 'CNN Vision', 'SVM Speech ML', 'Sensors & Relays'],
    detail:
      'Grounded in B.E. Electrical & Electronics Engineering (8.6 CGPA) — wiring sensors, motor actuators, and real-time machine learning models directly to physical hardware.',
    snippet: 'sensor.read() -> cnn_classify(frame) -> serial.actuate(MOTOR_PIN)',
  },
  {
    id: 'api',
    num: '02',
    title: 'APIs & AI Core',
    sub: 'High-Throughput Logic',
    stack: ['FastAPI', 'Python', 'Java', 'Spring Boot', 'Django / Flask', 'Gemini 2.5'],
    detail:
      'Architecting async REST backends, enterprise Java services, relational banking ledgers, and persona-grounded LLM intelligence endpoints.',
    snippet: '@app.post("/chat") -> gemini_2_5_flash.generate(SYSTEM_PROMPT, history)',
  },
  {
    id: 'frontend',
    num: '03',
    title: 'Creative Interfaces',
    sub: '60fps Spatial Web',
    stack: ['React 19', 'Framer Motion', 'JavaScript ES6+', 'SVG & Canvas 2D', 'CSS Architecture'],
    detail:
      'Designing editorial, accessible, tactile user interfaces with multi-theme contrast, physics motion, and playable interactive experiences.',
    snippet: '<NexusProvider theme="quantum" sound="web-audio" codeSplit />',
  },
  {
    id: 'cloud',
    num: '04',
    title: 'Cloud & IaC CI/CD',
    sub: 'Zero-Touch Delivery',
    stack: ['Terraform', 'GitHub Actions', 'AWS', 'Firebase', 'Vercel', 'MySQL & MongoDB'],
    detail:
      'Provisioning infrastructure declaratively with Terraform and automating PR preview environments + semantic versioned production releases.',
    snippet: 'gh_actions: lint -> build -> terraform_apply -> deploy(firebase, vercel)',
  },
];

const HERO_KPIS = [
  { val: '600+', lbl: 'LeetCode Solved' },
  { val: '20+', lbl: 'Shipped Systems' },
  { val: '35+', lbl: 'GitHub Repos' },
  { val: '8.6', lbl: 'B.E. EEE CGPA' },
];

const TICKER_ITEMS = [
  'SYSTEM ENGINEER @ TCS',
  '600+ LEETCODE · 1501 RATING',
  'REACT 19 + FASTAPI',
  'TERRAFORM IaC + GITHUB ACTIONS',
  'GEMINI 2.5 VOICE AI TWIN',
  'JAVA & SPRING BOOT',
  'CNN DEEP LEARNING & ARDUINO IOT',
  'NPTEL DOMAIN SCHOLAR & STAR',
];

const AI_QUICK_PROMPTS = [
  'Why should our team hire Sasikumar?',
  'Tell me about your System Engineer role at TCS',
  'How is your CI/CD + Terraform pipeline designed?',
  'Walk me through your best projects',
];

export default function Home() {
  const navigate = useNavigate();
  const { setTermOpen } = useNexus();
  const [activeLayer, setActiveLayer] = useState(2);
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
      <div className="home-editorial">
        {/* ══════════ ACT I: EDITORIAL SPLIT HERO ══════════ */}
        <section className="hero-stage">
          <div className="hero-copy">
            <motion.div
              className="hero-status-pill mono"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="status-pulse" />
              <span>SYSTEM ENGINEER @ TCS</span>
              <span className="pill-divider">/</span>
              <span>CHENNAI, INDIA</span>
            </motion.div>

            <motion.h1
              className="hero-headline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
            >
              <span className="hero-name">Sasikumar K.</span>
              <span className="hero-statement">
                Crafting <em className="serif-italic gradient-text">intelligent software</em> from
                silicon circuits to cloud scale.
              </span>
            </motion.h1>

            <motion.div
              className="hero-terminal-line"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
            >
              <span className="role-prefix mono">~/nexus $</span>
              <TypeWriter words={ROLES} />
            </motion.div>

            <motion.p
              className="hero-bio"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 }}
            >
              System Engineer at <strong>Tata Consultancy Services</strong> bridging B.E. EEE
              hardware discipline with expressive full-stack interfaces, cloud Infrastructure-as-Code,
              AI agents, and <strong>600+ algorithmic solutions</strong>.
            </motion.p>

            <motion.div
              className="hero-cta-cluster"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
            >
              <Link
                to="/projects"
                className="cta-primary"
                onClick={() => soundEngine.playClick()}
                data-cursor="WORK"
              >
                <span>Explore Selected Work</span>
                <FiArrowRight />
              </Link>

              <Link
                to="/speak"
                className="cta-glass cta-ai"
                onClick={() => soundEngine.playClick()}
                data-cursor="AI TWIN"
              >
                <FiCpu /> Talk to AI Twin
              </Link>

              <button
                type="button"
                className="cta-glass"
                onClick={() => {
                  soundEngine.playOpen();
                  setTermOpen(true);
                }}
                data-cursor="CLI"
              >
                <FiTerminal /> CLI
              </button>

              <a href="/resume.pdf" target="_blank" rel="noreferrer" className="cta-glass">
                <FiDownload /> Resume
              </a>
            </motion.div>

            {/* 4 Crisp High-Contrast KPI Pillars */}
            <motion.div
              className="hero-kpi-bar"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              {HERO_KPIS.map((k) => (
                <div key={k.lbl} className="hero-kpi-cell">
                  <span className="hk-val">{k.val}</span>
                  <span className="hk-lbl mono">{k.lbl}</span>
                </div>
              ))}
            </motion.div>

            <div className="hero-social-links">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="social-chip">
                <FiGithub /> GitHub
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="social-chip">
                <FiLinkedin /> LinkedIn (2K+)
              </a>
              <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" className="social-chip">
                <SiLeetcode /> LeetCode
              </a>
            </div>
          </div>

          <motion.div
            className="hero-card-stage"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.18, duration: 0.65 }}
          >
            <CollectorDossierCard />
          </motion.div>
        </section>

        {/* ══════════ KINETIC MARQUEE ══════════ */}
        <div className="nexus-ticker-wrap" aria-hidden="true">
          <div className="nexus-ticker">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span key={idx} className="ticker-item mono">
                <span className="ticker-diamond">✦</span> {item}
              </span>
            ))}
          </div>
        </div>

        {/* ══════════ ACT II: SILICON-TO-CLOUD INTERACTIVE SCHEMATIC ══════════ */}
        <section className="home-section">
          <div className="sec-head-split">
            <div>
              <span className="section-eyebrow">
                <span className="section-eyebrow-dot" /> 01 // FULL-SPECTRUM ARCHITECTURE
              </span>
              <h2 className="sec-display-title">
                From Physical <em className="serif-italic gradient-text">Silicon</em> to Cloud
                Pipelines
              </h2>
            </div>
            <p className="sec-head-note">
              Click any architectural node below to inspect how I design complete systems end-to-end.
            </p>
          </div>

          <div className="schematic-box nexus-glass">
            <div className="schematic-nodes">
              {ARCH_LAYERS.map((layer, idx) => (
                <button
                  key={layer.id}
                  type="button"
                  className={`sch-node ${activeLayer === idx ? 'active' : ''}`}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveLayer(idx);
                  }}
                >
                  <div className="sch-node-top">
                    <span className="sch-num mono">{layer.num}</span>
                    <span className="sch-arrow mono">→</span>
                  </div>
                  <strong>{layer.title}</strong>
                  <span className="sch-sub">{layer.sub}</span>
                </button>
              ))}
            </div>

            <motion.div
              key={ARCH_LAYERS[activeLayer].id}
              className="schematic-inspector"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24 }}
            >
              <div className="si-main">
                <span className="mono si-badge">
                  <FiLayers /> LAYER {ARCH_LAYERS[activeLayer].num} SPECIFICATION
                </span>
                <h3>{ARCH_LAYERS[activeLayer].title}</h3>
                <p>{ARCH_LAYERS[activeLayer].detail}</p>
                <div className="si-tags">
                  {ARCH_LAYERS[activeLayer].stack.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="si-code mono">
                <span className="si-code-lbl">// PIPELINE_FLOW</span>
                <code>{ARCH_LAYERS[activeLayer].snippet}</code>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ══════════ ACT III: VISUAL FLAGSHIP CASE STUDIES ══════════ */}
        <section className="home-section">
          <div className="sec-head-split">
            <div>
              <span className="section-eyebrow">
                <span className="section-eyebrow-dot" /> 02 // CURATED CASE STUDIES
              </span>
              <h2 className="sec-display-title">
                Selected <em className="serif-italic gradient-text">Production</em> Shipments
              </h2>
            </div>
            <Link to="/projects" className="sec-view-all mono" onClick={() => soundEngine.playClick()}>
              View All 20+ Builds &amp; 35+ Repos <FiArrowRight />
            </Link>
          </div>

          <div className="home-cases-grid">
            {DEV_PROJECTS.slice(0, 3).map((p, idx) => (
              <article key={p.title} className="home-case-card nexus-glass">
                <ProjectVisual title={p.title} color={p.color} index={idx} live={p.live} type="dev" />
                <div className="hcc-body">
                  <div className="hcc-meta-row">
                    <span className="hcc-role mono">{p.role}</span>
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="hcc-live mono"
                      >
                        ● LIVE ↗
                      </a>
                    )}
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="hcc-tags">
                    {p.tags.slice(0, 4).map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ══════════ ACT IV: DUAL PROOF & INTERACTIVE STUDIO ══════════ */}
        <section className="home-section">
          <div className="dual-studio-grid">
            {/* Left: LeetCode 600+ + Playable Arena */}
            <div className="studio-dsa-card nexus-glass">
              <div className="sdc-top mono">
                <span>
                  <SiLeetcode /> // ALGORITHMIC_MASTERY
                </span>
                <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" className="sdc-verify">
                  @SASIKUMAR-K <FiExternalLink />
                </a>
              </div>

              <div className="sdc-ring-layout">
                <div className="sdc-gauge">
                  <svg viewBox="0 0 120 120" className="sdc-svg">
                    <circle cx="60" cy="60" r="48" className="sdc-track" />
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      className="sdc-fill"
                      strokeDasharray="301.6"
                      strokeDashoffset="42"
                    />
                  </svg>
                  <div className="sdc-gauge-text">
                    <strong>600+</strong>
                    <span className="mono">SOLVED</span>
                  </div>
                </div>

                <div className="sdc-stats-list">
                  <div className="sdc-row">
                    <strong>1,501</strong>
                    <span className="mono">Contest Rating</span>
                  </div>
                  <div className="sdc-row">
                    <strong>481</strong>
                    <span className="mono">Python3 Problems</span>
                  </div>
                  <div className="sdc-row">
                    <strong>191</strong>
                    <span className="mono">Java Problems</span>
                  </div>
                </div>
              </div>

              <div className="sdc-bottom-links">
                <Link to="/skills" className="sdc-btn mono" onClick={() => soundEngine.playClick()}>
                  Skill Radar <FiArrowRight />
                </Link>
                <Link
                  to="/hobbies"
                  className="sdc-btn accent mono"
                  onClick={() => soundEngine.playClick()}
                >
                  <FiZap /> Play Live Chess &amp; Badminton Arena
                </Link>
              </div>
            </div>

            {/* Right: Instant AI Twin Console */}
            <div className="studio-ai-card nexus-glass">
              <div className="sac-head">
                <div className="sac-orb">
                  <FiCpu />
                </div>
                <div>
                  <span className="mono sac-eyebrow">GEMINI 2.5 FLASH · VOICE &amp; TEXT</span>
                  <h3>Interview Sasikumar&rsquo;s AI Twin</h3>
                </div>
              </div>

              <p className="sac-lead">
                Ask any technical, career, or architectural question — jump straight into a live
                voice-capable conversation grounded in my real work.
              </p>

              <form
                className="sac-form"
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
                <button type="submit">
                  <FiSend /> Ask AI
                </button>
              </form>

              <div className="sac-chips">
                {AI_QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    className="sac-chip"
                    onClick={() => launchAiQuestion(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
