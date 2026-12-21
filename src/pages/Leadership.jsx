import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiCalendar,
  FiGlobe,
  FiInstagram,
  FiDownload,
  FiChevronDown,
  FiHeart,
  FiArrowRight,
} from 'react-icons/fi';
import PageWrapper from '../components/PageWrapper';
import { soundEngine } from '../utils/soundEngine';
import './Leadership.css';

const ROLES = [
  {
    id: 1,
    emoji: '🔬',
    title: 'Vice President & Technical Lead',
    org: 'Science Club — Sathyabama (SIST)',
    period: 'Feb 2023 – Aug 2024',
    color: '#8b5cf6',
    tags: ['Vice President', 'Technical Lead'],
    desc: 'Led the technical wing of the Science Club and elevated to Vice President — introducing digital-first initiatives that set a new benchmark across university clubs.',
    highlights: [
      'Engineered and deployed the first-ever club website in the college',
      'Designed the official visual identity & brand logo for the Science Club',
      'Spearheaded "School on Wheels" — hands-on science outreach for school students',
      'Directed multiple campus-wide technical & scientific symposium events',
    ],
    links: [
      { label: 'Live Club Website', icon: <FiGlobe />, href: 'https://sistscienceclub.web.app/' },
      { label: 'Club Instagram', icon: <FiInstagram />, href: 'https://www.instagram.com/science_club_sist/' },
    ],
  },
  {
    id: 2,
    emoji: '💻',
    title: 'Technical Co-Lead',
    org: 'ACM Student Chapter — Sathyabama',
    period: 'Jan 2024 – Dec 2024',
    color: '#06b6d4',
    tags: ['ACM Technical Co-Lead'],
    desc: 'Drove the technical roadmap for the university chapter of ACM — the world’s largest scientific and educational computing society.',
    highlights: [
      'Architected & shipped the official Horizon 2024 Symposium platform',
      'Organized and directed "Code Rush" competitive programming tournament',
      'Mentored chapter developers across web and algorithmic events',
    ],
    links: [
      { label: 'Horizon 2024 Live', icon: <FiGlobe />, href: 'https://horizon2024.web.app/' },
      { label: 'ACM Instagram', icon: <FiInstagram />, href: 'https://www.instagram.com/acmsathyabama/' },
      { label: 'Announcement Post', icon: <FiInstagram />, href: 'https://www.instagram.com/p/C2R3hR2v5fe/?img_index=3' },
    ],
  },
  {
    id: 3,
    emoji: '🌱',
    title: 'EEE Department Coordinator',
    org: 'Community Development Club (CDC) — SIST',
    period: 'Jun 2023 – May 2024',
    color: '#10b981',
    tags: ['Department Coordinator'],
    desc: 'Represented the EEE department in the Community Development Club, championing student confidence, public speaking, and social outreach.',
    highlights: [
      'Conceptualized & hosted "Fearless Echoes" — empowering students to conquer stage fear',
      'Transformed personal public-speaking confidence by leading from the stage',
      'Coordinated cross-departmental student engagement campaigns',
    ],
    links: [
      { label: 'CDC Instagram', icon: <FiInstagram />, href: 'https://www.instagram.com/cdc_sist2025/' },
      { label: 'Position Post', icon: <FiInstagram />, href: 'https://www.instagram.com/p/CuCQld8yNgC/?img_index=8' },
    ],
  },
];

const VOLUNTEERING = [
  {
    id: 'v4',
    icon: '📚',
    title: 'Karpoom Karpipoom — Executive Core Team',
    org: 'Maatram Foundation',
    period: '2022 – Present',
    color: '#a78bfa',
    desc: 'Free higher-secondary tuition initiative for underprivileged 12th-grade students. Began as a Physics tutor and rose into the Executive Core Team.',
    highlights: [
      'Taught 12th-grade Physics to deserving students',
      'Automated the entire student admission workflow in 2025',
      'Spearheading dedicated digital portal architecture',
    ],
  },
  {
    id: 'v1',
    icon: '🌟',
    title: 'Main University SPOC — Sathyabama',
    org: 'Maatram Foundation',
    period: '2022 – 2025',
    color: '#f59e0b',
    desc: 'Primary Student Point of Contact bridging Sathyabama scholars with Maatram Foundation leadership.',
    highlights: [
      'Coordinated batch SPOCs across all 4 academic years',
      'Streamlined scholar communication and readiness programs',
    ],
  },
  {
    id: 'v2',
    icon: '🏠',
    title: 'Physical Verification Volunteer',
    org: 'Maatram Foundation',
    period: '2023 · 2024 · 2025',
    color: '#f59e0b',
    desc: 'Conducted in-person household visits across 3 consecutive admission cycles to ensure scholarships reached genuinely deserving families.',
    highlights: ['On-ground home visits & background verification across 3 years'],
  },
  {
    id: 'v6',
    icon: '💡',
    title: 'Technical & Programming Mentor',
    org: 'Maatram Foundation',
    period: '2023 – Present',
    color: '#06b6d4',
    desc: 'Mentoring foundation scholars in programming fundamentals, DSA, and technical interview readiness.',
    highlights: ['Guided students in coding & placement preparation'],
  },
  {
    id: 'v5',
    icon: '🏫',
    title: 'School Career Guidance Speaker',
    org: 'Maatram Foundation',
    period: '2023 – 2025',
    color: '#10b981',
    desc: 'Visited schools to inspire students with higher-education awareness and engineering career pathways.',
    highlights: ['Delivered interactive career awareness sessions across schools'],
  },
  {
    id: 'v3',
    icon: '🎤',
    title: 'Admissions Technical Operations',
    org: 'Maatram Foundation',
    period: '2023 – 2025',
    color: '#38bdf8',
    desc: 'Managed digital operations during annual scholarship admission drives.',
    highlights: ['Technical operations & applicant tracking'],
  },
];

const JOURNEY = [
  { year: '2021', label: 'Explorer', text: 'Entered SIST EEE — active participant in technical events', color: '#8b5cf6' },
  { year: '2022', label: 'Connector', text: 'Appointed Maatram Foundation SPOC & Physics Tutor', color: '#06b6d4' },
  { year: '2023', label: 'Builder', text: 'Built 1st club site at SIST · CDC Coordinator · Science Club Tech Lead', color: '#10b981' },
  { year: '2024', label: 'Executive', text: 'Science Club Vice President + ACM Technical Co-Lead (Horizon 24)', color: '#f59e0b' },
  { year: '2025+', label: 'Impact Scale', text: 'Automated Maatram Admissions · ILAM Thalir Award · TCS System Engineer', color: '#ec4899' },
];

function RoleCard({ role, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="lc-card nexus-glass" style={{ '--lc': role.color }}>
      <div className="lc-stripe" style={{ background: role.color }} />
      <button
        type="button"
        className="lc-top"
        onClick={() => {
          soundEngine.playClick();
          setOpen((o) => !o);
        }}
      >
        <div
          className="lc-icon"
          style={{ background: `${role.color}18`, border: `1px solid ${role.color}40` }}
        >
          {role.emoji}
        </div>
        <div className="lc-main">
          <div className="lc-tags">
            {role.tags.map((t) => (
              <span
                key={t}
                className="lc-tag mono"
                style={{
                  color: role.color,
                  borderColor: `${role.color}44`,
                  background: `${role.color}14`,
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <h3 className="lc-title">{role.title}</h3>
          <p className="lc-org">{role.org}</p>
          <span className="lc-period mono">
            <FiCalendar /> {role.period}
          </span>
        </div>
        <motion.div
          className="lc-chevron"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <FiChevronDown />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="lc-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <p className="lc-desc">{role.desc}</p>
            <ul className="lc-list">
              {role.highlights.map((h) => (
                <li key={h}>
                  <FiArrowRight style={{ color: role.color, flexShrink: 0, marginTop: 3 }} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="lc-links">
              {role.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="lc-link mono"
                  style={{ color: role.color, borderColor: `${role.color}55` }}
                >
                  {l.icon} {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Leadership() {
  return (
    <PageWrapper>
      <div className="section-wrapper">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot" /> CHAPTER 07 // LEADERSHIP &amp; SOCIAL IMPACT
        </span>
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Leading, Building &amp; <em className="serif-italic gradient-text">Giving Back</em>
        </motion.h1>
        <p className="section-lead">
          From participant to Vice President, ACM Technical Co-Lead, and 4+ years transforming lives through Maatram Foundation.
        </p>

        {/* Impact KPI Strip */}
        <div className="lead-kpi-strip">
          {[
            { val: '03', lbl: 'Executive Club Titles' },
            { val: '1st', lbl: 'Club Website @ SIST' },
            { val: '4+ Yrs', lbl: 'Maatram Volunteering' },
            { val: '2025', lbl: 'Admissions Automated' },
          ].map((k) => (
            <div key={k.lbl} className="lead-kpi nexus-glass">
              <span className="lk-val gradient-text">{k.val}</span>
              <span className="lk-lbl mono">{k.lbl}</span>
            </div>
          ))}
        </div>

        {/* Club Roles */}
        <div className="lc-list-wrap">
          {ROLES.map((r, i) => (
            <RoleCard key={r.id} role={r} defaultOpen={i === 0} />
          ))}
        </div>

        {/* Evolution Arc */}
        <section className="journey-section">
          <h2 className="section-sub-title">
            Leadership <span className="gradient-text">Evolution Arc</span>
          </h2>
          <div className="journey-cards-row">
            {JOURNEY.map((j) => (
              <div key={j.year} className="journey-step-card nexus-glass">
                <span className="jsc-year mono" style={{ color: j.color }}>
                  {j.year}
                </span>
                <h4>{j.label}</h4>
                <p>{j.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Maatram Foundation Volunteering */}
        <section className="vol-section">
          <div className="vol-header-row">
            <div className="vol-title-wrap">
              <FiHeart className="vol-heart" />
              <div>
                <h2 className="section-sub-title" style={{ marginBottom: 2 }}>
                  Maatram Foundation Ecosystem
                </h2>
                <p className="vol-subtitle mono">// EMPOWERING_UNDERPRIVILEGED_SCHOLARS</p>
              </div>
            </div>
            <a
              href="https://www.maatramfoundation.com/"
              target="_blank"
              rel="noreferrer"
              className="maatram-badge"
            >
              <span className="maatram-dot" /> maatramfoundation.com ↗
            </a>
          </div>

          <div className="vol-bento-grid">
            {VOLUNTEERING.map((v) => (
              <div key={v.id} className="vc-bento-card nexus-glass">
                <div className="vc-stripe" style={{ background: v.color }} />
                <div className="vcb-head">
                  <span
                    className="vc-icon"
                    style={{ background: `${v.color}18`, border: `1px solid ${v.color}38` }}
                  >
                    {v.icon}
                  </span>
                  <span className="vc-period mono">{v.period}</span>
                </div>
                <h4>{v.title}</h4>
                <p className="vcb-desc">{v.desc}</p>
                {v.highlights.map((h) => (
                  <span key={h} className="vcb-highlight mono">
                    ✦ {h}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Star of Excellence Certificate */}
        <div className="cert-banner nexus-glass">
          <div className="cert-left">
            <span className="cert-icon">🏅</span>
            <div>
              <h4>Star of Excellence — Official Portfolio of Proof</h4>
              <p className="mono">
                Verified documentation of events directed, organized &amp; won across college
              </p>
            </div>
          </div>
          <a href="/star-of-excellence.pdf" target="_blank" rel="noreferrer" className="cert-btn">
            <FiDownload /> Open Certificate PDF
          </a>
        </div>
      </div>
    </PageWrapper>
  );
}
