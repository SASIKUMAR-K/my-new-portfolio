import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiCode,
  FiHeart,
  FiZap,
  FiTerminal,
  FiArrowRight,
  FiCpu,
  FiCloud,
  FiCopy,
  FiBriefcase,
  FiMapPin,
} from 'react-icons/fi';
import profileImg from '../assets/profile.jpg';
import PageWrapper from '../components/PageWrapper';
import { PROFILE } from '../data/portfolioData';
import { useNexus } from '../context/nexusContext';
import { soundEngine } from '../utils/soundEngine';
import './About.css';

const STATS = [
  { label: 'GitHub Repos', value: '35+' },
  { label: 'LeetCode Solved', value: '600+' },
  { label: 'Projects Shipped', value: '20+' },
  { label: 'NPTEL Certs', value: '07' },
];

const TRAITS = [
  {
    icon: <FiCode />,
    title: 'Architectural Cleanliness',
    desc: 'Readable, modular systems built for maintainability and scale.',
  },
  {
    icon: <FiZap />,
    title: 'Silicon-to-Cloud Range',
    desc: 'Equally at home wiring Arduino sensors or Terraform CI/CD.',
  },
  {
    icon: <FiHeart />,
    title: 'Community Impact',
    desc: '4+ years mentoring & automating admissions at Maatram Foundation.',
  },
  {
    icon: <FiTerminal />,
    title: 'Relentless Problem Solver',
    desc: '600+ DSA challenges solved across Python, Java, and SQL.',
  },
];

const JSON_SPEC = `{
  "engineer": "Sasikumar K",
  "currentRole": "System Engineer @ Tata Consultancy Services (TCS)",
  "base": "Chennai, Tamil Nadu, India",
  "origin": "B.E. Electrical & Electronics Engineering (8.6 CGPA)",
  "superpower": "Bridging hardware precision with full-stack cloud & AI",
  "coreStack": ["React 19", "FastAPI", "Python", "Java", "Spring Boot", "MySQL", "AWS", "Terraform"],
  "problemSolving": { "leetcodeSolved": "600+", "contestRating": 1501 },
  "beyondCode": ["Chess.com Elite League (419 Rapid Wins)", "Badminton Local Champion"],
  "status": "Open to high-impact engineering collaborations"
}`;

export default function About() {
  const [mode, setMode] = useState('narrative');
  const { showToast } = useNexus();

  const copyJson = () => {
    navigator.clipboard?.writeText(JSON_SPEC);
    soundEngine.playSuccess();
    showToast('Copied sasikumar.json manifest!');
  };

  return (
    <PageWrapper>
      <div className="section-wrapper">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot" /> CHAPTER 02 // IDENTITY DOSSIER
        </span>
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Architect Behind <em className="serif-italic gradient-text">The Code</em>
        </motion.h1>
        <p className="section-lead">
          From Electrical &amp; Electronics circuits to enterprise cloud software at TCS — an engineer driven by curiosity, precision, and real-world impact.
        </p>

        <blockquote className="about-pullquote nexus-glass">
          <span className="serif-italic">
            &ldquo;Great software bridges deterministic hardware precision with human-centered beauty.&rdquo;
          </span>
        </blockquote>

        <div className="about-grid">
          {/* LEFT DOSSIER CARD */}
          <motion.div
            className="about-dossier"
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="about-img-frame">
              <img src={profileImg} alt="Sasikumar K" />
              <div className="about-img-hud mono">
                <span className="hud-online-dot" />
                <span>SYS_ENG // TCS</span>
              </div>
            </div>

            <div className="dossier-meta">
              <div className="dm-row">
                <FiBriefcase className="dm-icon" />
                <div>
                  <span className="dm-lbl mono">CURRENT ROLE</span>
                  <strong>System Engineer — Tata Consultancy Services</strong>
                </div>
              </div>
              <div className="dm-row">
                <FiMapPin className="dm-icon" />
                <div>
                  <span className="dm-lbl mono">BASE OF OPERATIONS</span>
                  <strong>{PROFILE.location}</strong>
                </div>
              </div>
            </div>

            <div className="about-stats">
              {STATS.map((s) => (
                <div key={s.label} className="stat-card glow-border">
                  <span className="stat-value gradient-text">{s.value}</span>
                  <span className="stat-label mono">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT INTERACTIVE TABS */}
          <motion.div
            className="about-right"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.22 }}
          >
            <div className="dossier-tabs">
              {[
                { id: 'narrative', label: '01 · Story' },
                { id: 'dna', label: '02 · Dual-Brain DNA' },
                { id: 'json', label: '03 · sasikumar.json' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`dossier-tab mono ${mode === tab.id ? 'active' : ''}`}
                  onClick={() => {
                    soundEngine.playClick();
                    setMode(tab.id);
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {mode === 'narrative' && (
                <motion.div
                  key="narrative"
                  className="about-panel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <p>
                    Hey there! I&rsquo;m <strong>Sasikumar K</strong>, a full-stack &amp; cloud engineer currently serving as a <strong>System Engineer at Tata Consultancy Services (TCS)</strong> in Chennai, India.
                  </p>
                  <p>
                    My engineering foundation began in <strong>Electrical &amp; Electronics Engineering (B.E., 8.6 CGPA)</strong> at Sathyabama Institute of Science and Technology — where working with microcontrollers and machines sparked an obsession with software architecture, algorithms, and full-stack product creation.
                  </p>
                  <p>
                    Since writing my first lines of code, I&rsquo;ve shipped <strong>20+ applications across 35+ GitHub repositories</strong>, solved <strong>600+ LeetCode problems</strong>, pioneered the first-ever club website at my university, and led technical initiatives across ACM, Science Club, and the <strong>Maatram Foundation</strong>.
                  </p>

                  <div className="about-tags">
                    {[
                      'Python',
                      'Java',
                      'JavaScript',
                      'React 19',
                      'FastAPI',
                      'Spring Boot',
                      'MySQL',
                      'AWS',
                      'Terraform',
                      'CI/CD',
                    ].map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {mode === 'dna' && (
                <motion.div
                  key="dna"
                  className="about-panel dna-grid"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="dna-card">
                    <div className="dna-head">
                      <FiCpu className="dna-icon" />
                      <span className="mono">SILICON &amp; EEE MINDSET</span>
                    </div>
                    <h4>Hardware-Grade Determinism</h4>
                    <p>
                      Trained in circuits, sensors, and embedded microcontrollers — thinking in signal latency, fault tolerance, and physical-world reliability.
                    </p>
                    <ul>
                      <li>Arduino &amp; Motor Actuation Firmware</li>
                      <li>Real-Time CNN &amp; SVM Edge Models</li>
                      <li>Closed-Loop Safety &amp; Solar Robotics</li>
                    </ul>
                  </div>

                  <div className="dna-card">
                    <div className="dna-head">
                      <FiCloud className="dna-icon cyan" />
                      <span className="mono">CLOUD &amp; FULL-STACK MINDSET</span>
                    </div>
                    <h4>Scalable Distributed Software</h4>
                    <p>
                      Engineering reactive frontends, async APIs, automated DevOps pipelines, and LLM-powered user experiences that scale effortlessly.
                    </p>
                    <ul>
                      <li>React 19 + Framer Motion Interfaces</li>
                      <li>FastAPI, Spring Boot, Django &amp; MySQL</li>
                      <li>Terraform IaC + GitHub Actions CI/CD</li>
                    </ul>
                  </div>
                </motion.div>
              )}

              {mode === 'json' && (
                <motion.div
                  key="json"
                  className="about-panel json-panel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="json-topbar mono">
                    <span>sasikumar.manifest.json</span>
                    <button type="button" className="json-copy-btn mono" onClick={copyJson}>
                      <FiCopy /> Copy JSON
                    </button>
                  </div>
                  <pre className="json-code mono">{JSON_SPEC}</pre>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="traits-grid">
              {TRAITS.map((t) => (
                <motion.div
                  key={t.title}
                  className="trait-card"
                  whileHover={{ y: -3, borderColor: 'var(--border-strong)' }}
                >
                  <span className="trait-icon">{t.icon}</span>
                  <div>
                    <h4>{t.title}</h4>
                    <p>{t.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="about-cta-row">
              <Link to="/skills" className="see-skills-btn" onClick={() => soundEngine.playClick()}>
                Explore Neural Skill Radar <FiArrowRight />
              </Link>
              <Link
                to="/speak"
                className="see-skills-btn secondary"
                onClick={() => soundEngine.playClick()}
              >
                Interview My AI Twin <FiArrowRight />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
}
