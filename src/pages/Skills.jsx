import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiCode, FiServer, FiDatabase, FiCloud, FiCpu, FiCheckCircle } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import PageWrapper from '../components/PageWrapper';
import { PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';
import './Skills.css';

const DOMAINS = [
  {
    id: 'frontend',
    name: 'Frontend Architecture',
    short: 'Frontend',
    score: 90,
    icon: <FiCode />,
    summary: 'Crafting 60fps interactive SPAs, glassmorphic design systems, and responsive web portals.',
    skills: [
      { name: 'HTML5 & Modern CSS3', level: 92, proof: '20+ responsive apps & custom animations' },
      { name: 'JavaScript (ES6+)', level: 84, proof: 'Interactive UI engines, DOM & Canvas 2D' },
      { name: 'React 19 & Router', level: 82, proof: 'Horizon 2024, Science Club, Short Link, Nexus OS' },
      { name: 'Framer Motion & Bootstrap', level: 80, proof: 'Physics transitions & rapid UI layouts' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend & Microservices',
    short: 'Backend',
    score: 86,
    icon: <FiServer />,
    summary: 'Building async REST APIs, LLM gateways, relational business logic, and enterprise services.',
    skills: [
      { name: 'Python & FastAPI', level: 88, proof: 'Gemini 2.5 AI Twin API & 481 LeetCode solutions' },
      { name: 'Django & Flask', level: 82, proof: 'Shopping Web App, Net Banking, CGPA Engines' },
      { name: 'Java & Spring Boot', level: 74, proof: 'TCS enterprise foundation & 191 LeetCode solutions' },
      { name: 'Node.js & Express', level: 64, proof: 'MongoDB blog & Handlebars auth microservices' },
    ],
  },
  {
    id: 'dsa',
    name: 'Algorithms & DSA',
    short: '600+ DSA',
    score: 94,
    icon: <SiLeetcode />,
    summary: '600+ LeetCode problems solved with a 1,501 Contest Rating and top acceptance benchmarks.',
    skills: [
      { name: 'Arrays, Strings & Hashing', level: 95, proof: '660+ combined topic tags solved on LeetCode' },
      { name: 'Sorting, Math & Greedy', level: 88, proof: '244+ algorithmic optimization problems' },
      { name: 'Dynamic Programming', level: 78, proof: '47 DP & state-transition problems solved' },
      { name: 'Trees, Graphs & Monotonic Stack', level: 80, proof: 'Divide & Conquer + Contest Rank 657/4018' },
    ],
  },
  {
    id: 'database',
    name: 'Data & Persistence',
    short: 'Databases',
    score: 85,
    icon: <FiDatabase />,
    summary: 'Designing normalized relational schemas, ACID banking ledgers, and realtime cloud stores.',
    skills: [
      { name: 'MySQL & Relational SQL', level: 88, proof: '54 LeetCode SQL + Banking/Shopping schemas' },
      { name: 'Firebase (Hosting & DB)', level: 82, proof: '6+ live production `.web.app` deployments' },
      { name: 'MongoDB', level: 70, proof: 'Document-oriented auth & blog backends' },
      { name: 'Google Sheets API Sync', level: 85, proof: 'Live club event registration automation' },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud, CI/CD & IaC',
    short: 'Cloud & IaC',
    score: 78,
    icon: <FiCloud />,
    summary: 'Automating multi-stage PR previews, semantic releases, and serverless cloud infrastructure.',
    skills: [
      { name: 'GitHub Actions CI/CD', level: 85, proof: 'Automated Dev PR previews + Prod semver releases' },
      { name: 'Terraform (IaC)', level: 75, proof: 'Declarative Vercel & backend environment provisioning' },
      { name: 'AWS & Cloud Computing', level: 74, proof: 'NPTEL Cloud Computing certified + cloud deploys' },
      { name: 'Docker & Vercel Serverless', level: 72, proof: 'Containerized services & edge Python APIs' },
    ],
  },
  {
    id: 'iot',
    name: 'AI, ML & Embedded IoT',
    short: 'AI & IoT',
    score: 84,
    icon: <FiCpu />,
    summary: 'Uniting Gemini LLMs, CNN/SVM machine learning, and physical Arduino hardware controllers.',
    skills: [
      { name: 'Gemini API & Prompt Engineering', level: 88, proof: 'Custom AI Twin persona & RAG knowledge core' },
      { name: 'Deep Learning (CNN) & SVM', level: 80, proof: 'Traffic Sign Vision & Speech-Controlled Car' },
      { name: 'Arduino & Embedded Sensors', level: 86, proof: 'Solar Cleaning Robot & Gas Leak Auto-Dialer' },
    ],
  },
];

const DSA_TOPICS = [
  { topic: 'Arrays', count: 344, tier: 'Fundamental' },
  { topic: 'Strings', count: 173, tier: 'Fundamental' },
  { topic: 'Hash Table', count: 143, tier: 'Intermediate' },
  { topic: 'Mathematics', count: 94, tier: 'Intermediate' },
  { topic: 'Sorting', count: 91, tier: 'Fundamental' },
  { topic: 'Greedy', count: 59, tier: 'Intermediate' },
  { topic: 'Dynamic Programming', count: 47, tier: 'Advanced' },
  { topic: 'Divide & Conquer', count: 11, tier: 'Advanced' },
];

const TOOLS = [
  'Git',
  'GitHub Actions',
  'Terraform',
  'VS Code',
  'Postman',
  'Firebase CLI',
  'Vercel CLI',
  'Arduino IDE',
  'Flake8 / ESLint',
];

function HexRadar({ activeIndex, onSelect }) {
  const cx = 160;
  const cy = 160;
  const maxR = 108;

  const pointAt = (idx, pct) => {
    const angle = (Math.PI * 2 * idx) / DOMAINS.length - Math.PI / 2;
    const r = (pct / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const polygonPoints = DOMAINS.map((d, i) => {
    const pt = pointAt(i, d.score);
    return `${pt.x},${pt.y}`;
  }).join(' ');

  return (
    <div className="radar-box nexus-glass">
      <div className="radar-topline mono">
        <span>// NEURAL_PROFICIENCY_POLYGON</span>
        <span>CLICK NODE</span>
      </div>
      <svg viewBox="0 0 320 320" className="radar-svg">
        {[35, 68, 100].map((lvl) => (
          <polygon
            key={lvl}
            points={DOMAINS.map((_, i) => {
              const p = pointAt(i, lvl);
              return `${p.x},${p.y}`;
            }).join(' ')}
            className="radar-ring"
          />
        ))}

        {DOMAINS.map((_, i) => {
          const outer = pointAt(i, 100);
          return <line key={i} x1={cx} y1={cy} x2={outer.x} y2={outer.y} className="radar-axis" />;
        })}

        <polygon points={polygonPoints} className="radar-shape" />

        {DOMAINS.map((d, i) => {
          const pt = pointAt(i, d.score);
          const lbl = pointAt(i, 124);
          const isSelected = i === activeIndex;
          return (
            <g
              key={d.id}
              className={`radar-node-group ${isSelected ? 'selected' : ''}`}
              onClick={() => {
                soundEngine.playClick();
                onSelect(i);
              }}
            >
              <circle cx={pt.x} cy={pt.y} r={isSelected ? 7 : 5} className="radar-dot" />
              <text x={lbl.x} y={lbl.y} textAnchor="middle" dominantBaseline="middle" className="radar-label mono">
                {d.short}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState(0);
  const current = DOMAINS[active];

  return (
    <PageWrapper>
      <div className="section-wrapper">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot" /> CHAPTER 03 // CAPABILITY MATRIX
        </span>
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Neural <em className="serif-italic gradient-text">Tech Arsenal</em>
        </motion.h1>
        <p className="section-lead">
          Backed by real deployments, CI/CD automation, hardware prototypes, and 600+ verified algorithmic solutions.
        </p>

        {/* Domain Switcher Tabs */}
        <div className="skills-tabs">
          {DOMAINS.map((d, i) => (
            <button
              key={d.id}
              type="button"
              className={`skill-tab ${active === i ? 'active' : ''}`}
              onClick={() => {
                soundEngine.playClick();
                setActive(i);
              }}
            >
              <span className="st-icon">{d.icon}</span>
              <span>{d.short}</span>
            </button>
          ))}
        </div>

        {/* Radar + Evidence Cards Grid */}
        <div className="skills-command-grid">
          <HexRadar activeIndex={active} onSelect={setActive} />

          <motion.div
            key={current.id}
            className="skills-evidence-panel nexus-glass"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
          >
            <div className="sep-header">
              <div className="sep-icon">{current.icon}</div>
              <div>
                <span className="mono sep-code">DOMAIN INDEX // {current.score}% READINESS</span>
                <h2>{current.name}</h2>
              </div>
            </div>
            <p className="sep-summary">{current.summary}</p>

            <div className="evidence-list">
              {current.skills.map((s, idx) => (
                <div key={s.name} className="evidence-item">
                  <div className="ev-top">
                    <span className="ev-name">{s.name}</span>
                    <span className="ev-pct mono">{s.level}%</span>
                  </div>
                  <div className="skill-bar-bg">
                    <motion.div
                      className="skill-bar-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${s.level}%` }}
                      transition={{ duration: 0.75, delay: idx * 0.08, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="ev-proof mono">
                    <FiCheckCircle /> {s.proof}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* LeetCode 600+ Deep Telemetry Vault */}
        <motion.section
          className="dsa-vault nexus-glass"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="dsa-vault-head">
            <div>
              <span className="mono dsa-eyebrow">// LEETCODE_VERIFIED_TELEMETRY</span>
              <h3>
                600+ Algorithmic Problems Solved <span className="gradient-text">(@SASIKUMAR-K)</span>
              </h3>
            </div>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noreferrer"
              className="dsa-profile-btn mono"
            >
              <SiLeetcode /> Live LeetCode Profile <FiExternalLink />
            </a>
          </div>

          <div className="dsa-lang-strip">
            <div className="dsa-lang-card">
              <span className="dlc-num">481</span>
              <span className="dlc-lbl mono">Python3 Solutions</span>
            </div>
            <div className="dsa-lang-card">
              <span className="dlc-num">191</span>
              <span className="dlc-lbl mono">Java Solutions</span>
            </div>
            <div className="dsa-lang-card">
              <span className="dlc-num">54</span>
              <span className="dlc-lbl mono">MySQL Queries</span>
            </div>
            <div className="dsa-lang-card">
              <span className="dlc-num">1,501</span>
              <span className="dlc-lbl mono">Contest Rating</span>
            </div>
          </div>

          <div className="dsa-topics-grid">
            {DSA_TOPICS.map((t) => (
              <div key={t.topic} className="dsa-topic-pill">
                <div>
                  <span className="dtp-name">{t.topic}</span>
                  <span className="dtp-tier mono">{t.tier}</span>
                </div>
                <span className="dtp-count mono">×{t.count}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Engineering Toolchain */}
        <div className="tools-section">
          <h3 className="mono tools-title">// DAILY_ENGINEERING_TOOLCHAIN</h3>
          <div className="tools-grid">
            {TOOLS.map((t) => (
              <motion.div
                key={t}
                className="tool-chip"
                whileHover={{ y: -3, borderColor: 'var(--accent2)' }}
              >
                {t}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
