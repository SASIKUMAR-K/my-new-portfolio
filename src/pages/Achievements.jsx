import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiExternalLink } from 'react-icons/fi';
import PageWrapper from '../components/PageWrapper';
import { soundEngine } from '../utils/soundEngine';
import './Achievements.css';

const ACHIEVEMENTS = [
  {
    title: 'LeetCode 600+ Problems & 1,501 Contest Rating',
    org: 'LeetCode Global Platform',
    category: 'coding',
    desc: 'Solved 600+ algorithmic challenges across Python (481), Java (191), and MySQL (54), achieving Global Rank ~110,640 and Top 44% contest finish.',
    icon: '💻',
    color: '#ffa116',
    year: 'Ongoing',
    link: 'https://leetcode.com/u/SASIKUMAR-K/',
    linkLabel: 'Verify Profile',
  },
  {
    title: 'ILAM Thalir Award',
    org: 'Maatram Alumni Association',
    category: 'impact',
    desc: 'Honored for multi-year leadership, free 12th-grade Physics tutoring, and automating student admission workflows for underprivileged scholars.',
    icon: '🌟',
    color: '#a78bfa',
    year: '19 Jan 2025',
    link: null,
    linkLabel: 'Official Citation · 2025',
  },
  {
    title: 'Smt. Manonmani & Shri Rajagopan Memorial Award',
    org: 'Maatram Foundation',
    category: 'impact',
    desc: 'Presented for outstanding grassroots volunteering, home verification visits, and serving as Main University SPOC.',
    icon: '🏅',
    color: '#f59e0b',
    year: '16 Jan 2024',
    link: null,
    linkLabel: 'Foundation Honor · 2024',
  },
  {
    title: 'NPTEL Domain Scholar',
    org: 'NPTEL (IIT Consortium)',
    category: 'academic',
    desc: 'Earned the prestigious Domain Scholar distinction by completing 7 focused Computer Science & Cloud Computing courses.',
    icon: '🎓',
    color: '#06b6d4',
    year: '01 Nov 2024',
    link: 'https://linkshort.web.app/c',
    linkLabel: 'View Credentials',
  },
  {
    title: 'NPTEL Star Recognition',
    org: 'NPTEL (IIT Consortium)',
    category: 'academic',
    desc: 'Recognized as an NPTEL Star for sustained multi-semester academic excellence across national technical assessments.',
    icon: '⭐',
    color: '#10b981',
    year: '01 Nov 2024',
    link: 'https://linkshort.web.app/c',
    linkLabel: 'View Credentials',
  },
  {
    title: 'Star of Excellence Certificate',
    org: 'Sathyabama Institute of Science & Technology',
    category: 'impact',
    desc: 'Comprehensive institutional recognition for pioneering technical events, club leadership, and campus-wide initiatives.',
    icon: '🏆',
    color: '#8b5cf6',
    year: '2021 – 2025',
    link: '/star-of-excellence.pdf',
    linkLabel: 'Open Certificate PDF',
  },
  {
    title: 'SSLC School Second Rank (85.6%)',
    org: 'Ramakrishna Boys HSS',
    category: 'academic',
    desc: 'Secured second highest overall academic standing across the graduating school cohort.',
    icon: '📘',
    color: '#38bdf8',
    year: '2019',
    link: null,
    linkLabel: 'Academic Milestone',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Honors (7)' },
  { id: 'coding', label: 'Competitive Coding' },
  { id: 'impact', label: 'Social & Leadership Awards' },
  { id: 'academic', label: 'Academic & IIT NPTEL' },
];

export default function Achievements() {
  const [filter, setFilter] = useState('all');

  const visible =
    filter === 'all' ? ACHIEVEMENTS : ACHIEVEMENTS.filter((a) => a.category === filter);

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <PageWrapper>
      <div className="section-wrapper">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot" /> CHAPTER 06 // HOLOGRAPHIC TROPHY HALL
        </span>
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Honors &amp; <em className="serif-italic gradient-text">Milestones</em>
        </motion.h1>
        <p className="section-lead">
          Recognition across algorithmic problem-solving, national IIT/NPTEL scholarship, and grassroots social impact.
        </p>

        <div className="ach-filters">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`ach-filter-btn mono ${filter === f.id ? 'active' : ''}`}
              onClick={() => {
                soundEngine.playClick();
                setFilter(f.id);
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="achievements-grid">
          {visible.map((a, i) => (
            <motion.article
              key={a.title}
              className="achievement-card nexus-glass"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -5 }}
              onMouseMove={onMove}
              style={{ '--card-color': a.color }}
            >
              <div className="ach-foil-glare" />
              <div className="ach-accent" style={{ background: a.color }} />

              <div className="ach-card-head">
                <div
                  className="ach-icon-wrap"
                  style={{ background: `${a.color}18`, border: `1px solid ${a.color}44` }}
                >
                  <span>{a.icon}</span>
                </div>
                <span className="ach-year mono">{a.year}</span>
              </div>

              <div className="ach-content">
                <h3>{a.title}</h3>
                <p className="achievement-org">
                  <FiAward style={{ color: a.color }} /> {a.org}
                </p>
                <p className="achievement-desc">{a.desc}</p>

                {a.link ? (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noreferrer"
                    className="ach-link mono"
                    style={{ color: a.color, borderColor: `${a.color}55` }}
                  >
                    <FiExternalLink /> {a.linkLabel}
                  </a>
                ) : (
                  <span className="ach-soon mono">✦ {a.linkLabel}</span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
