import { motion } from 'framer-motion';
import {
  FiAward,
  FiCalendar,
  FiMapPin,
  FiBriefcase,
  FiExternalLink,
  FiCheckCircle,
} from 'react-icons/fi';
import PageWrapper from '../components/PageWrapper';
import './Education.css';

const EXPERIENCE = [
  {
    role: 'System Engineer',
    org: 'Tata Consultancy Services (TCS)',
    location: 'Chennai, Tamil Nadu, India',
    period: 'Present · Full-Time',
    badge: 'ACTIVE ROLE',
    desc: 'Engineering enterprise-grade software systems, applying clean full-stack architecture, cloud automation, and rigorous algorithmic problem-solving in production environments.',
    highlights: ['Enterprise Software Engineering', 'Java · Python · SQL · Cloud', 'Agile Delivery & Systems Design'],
  },
];

const EDUCATION = [
  {
    degree: 'B.E. Electrical and Electronics Engineering',
    school: 'Sathyabama Institute of Science and Technology (SIST)',
    period: '2021 – 2025',
    grade: '8.6 CGPA',
    desc: 'Where circuits met code — discovered my calling as a Technical Explorer, building the first-ever club website on campus, leading ACM & Science Club technical wings, and solving 600+ DSA problems.',
    skills: ['Software Engineering', 'Arduino & Embedded Systems', 'Electrical Machines', 'Full-Stack Web'],
    color: '#8b5cf6',
    icon: '🎓',
  },
  {
    degree: 'HSC — Physics, Chemistry & Mathematics',
    school: 'Ramakrishna Boys Higher Secondary School',
    period: '2020 – 2021',
    grade: '89.36%',
    desc: 'Built deep analytical foundations in Mathematics and Physics — later paying forward that passion by tutoring 12th-grade Physics students at Maatram Foundation.',
    skills: ['Mathematics', 'Physics', 'Chemistry', 'Analytical Reasoning'],
    color: '#06b6d4',
    icon: '📘',
  },
  {
    degree: 'SSLC — Secondary School Certificate',
    school: 'Ramakrishna Boys Higher Secondary School',
    period: '2018 – 2019',
    grade: '85.6% · School 2nd Rank',
    desc: 'Achieved School Second Rank — an early milestone of discipline and academic consistency.',
    skills: ['Mathematics', 'Science', 'Social Science', 'Tamil & English'],
    color: '#f59e0b',
    icon: '🏫',
  },
];

const NPTEL_COURSES = [
  { name: 'Data Structures & Algorithms Using Python', period: 'Jan – Mar 2023', domain: 'Algorithms' },
  { name: 'Database Management System (DBMS)', period: 'Jun – Dec 2023', domain: 'Data Systems' },
  { name: 'Programming in Java', period: 'Jun – Dec 2023', domain: 'Enterprise OOP' },
  { name: 'Python for Data Science', period: 'Jan – Mar 2023', domain: 'Data & ML' },
  { name: 'Cloud Computing', period: 'Jan – Apr 2023', domain: 'Cloud Infra' },
];

export default function Education() {
  return (
    <PageWrapper>
      <div className="section-wrapper">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot" /> CHAPTER 05 // CAREER &amp; ACADEMICS
        </span>
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Career &amp; <em className="serif-italic gradient-text">Academic Pedigree</em>
        </motion.h1>
        <p className="section-lead">
          From School Second Rank and an 8.6 CGPA engineering degree to System Engineer at Tata Consultancy Services.
        </p>

        {/* Enterprise Experience Spotlight */}
        <div className="exp-spotlight-wrap">
          {EXPERIENCE.map((exp) => (
            <motion.div
              key={exp.org}
              className="exp-card nexus-glass"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="exp-top">
                <div className="exp-icon-box">
                  <FiBriefcase />
                </div>
                <div className="exp-title-col">
                  <div className="exp-badge-row">
                    <span className="exp-live-pill mono">
                      <span className="exp-dot" /> {exp.badge}
                    </span>
                    <span className="exp-period mono">
                      <FiCalendar /> {exp.period}
                    </span>
                  </div>
                  <h2>{exp.role}</h2>
                  <p className="exp-org">
                    <strong>{exp.org}</strong> · <FiMapPin /> {exp.location}
                  </p>
                </div>
              </div>
              <p className="exp-desc">{exp.desc}</p>
              <div className="exp-tags">
                {exp.highlights.map((h) => (
                  <span key={h} className="tag">
                    {h}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Academic Timeline */}
        <h2 className="edu-sub-heading">
          Academic <span className="gradient-text">Chronology</span>
        </h2>

        <div className="timeline">
          <div className="timeline-line" />
          {EDUCATION.map((e, i) => (
            <motion.div
              key={e.degree}
              className="timeline-item"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.12 }}
            >
              <div
                className="timeline-dot"
                style={{ background: e.color, boxShadow: `0 0 16px ${e.color}88` }}
              >
                <span>{e.icon}</span>
              </div>
              <div className="timeline-card nexus-glass" style={{ borderColor: `${e.color}38` }}>
                <div className="timeline-card-header">
                  <div>
                    <h3>{e.degree}</h3>
                    <p className="tl-school">
                      <FiMapPin style={{ color: e.color }} /> {e.school}
                    </p>
                  </div>
                  <div className="tl-right">
                    <span className="tl-period mono">
                      <FiCalendar /> {e.period}
                    </span>
                    <span className="tl-grade mono" style={{ color: e.color }}>
                      <FiAward /> {e.grade}
                    </span>
                  </div>
                </div>
                <p className="tl-desc">{e.desc}</p>
                <div className="tl-skills">
                  {e.skills.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* NPTEL Domain Scholar Vault */}
        <motion.section
          className="nptel-vault nexus-glass"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="nptel-header">
            <div>
              <span className="mono nptel-eyebrow">// IIT / NPTEL NATIONAL CREDENTIALS · NOV 2024</span>
              <h3>
                NPTEL Domain Scholar &amp; <span className="gradient-text">NPTEL Star</span>
              </h3>
              <p>
                Awarded for mastering 7 specialized Computer Science &amp; Cloud courses with consistent distinction.
              </p>
            </div>
            <a
              href="https://linkshort.web.app/c"
              target="_blank"
              rel="noreferrer"
              className="nptel-verify-btn mono"
            >
              Verify All Certificates <FiExternalLink />
            </a>
          </div>

          <div className="nptel-courses-grid">
            {NPTEL_COURSES.map((c) => (
              <div key={c.name} className="nptel-course-card">
                <div className="ncc-top">
                  <span className="ncc-domain mono">{c.domain}</span>
                  <span className="ncc-period mono">{c.period}</span>
                </div>
                <h4>
                  <FiCheckCircle className="ncc-check" /> {c.name}
                </h4>
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </PageWrapper>
  );
}
