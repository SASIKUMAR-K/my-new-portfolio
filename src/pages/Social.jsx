import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiMail,
  FiSend,
  FiMapPin,
  FiPhone,
  FiArrowUpRight,
  FiCopy,
  FiDownload,
} from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import PageWrapper from '../components/PageWrapper';
import { PROFILE } from '../data/portfolioData';
import { useNexus } from '../context/nexusContext';
import { soundEngine } from '../utils/soundEngine';
import './Social.css';

const SOCIALS = [
  {
    name: 'GitHub',
    handle: '@SASIKUMAR-K',
    icon: <FiGithub />,
    href: PROFILE.github,
    color: '#e2e8f0',
    desc: '35+ Open-source repositories & CI/CD pipelines',
  },
  {
    name: 'LinkedIn',
    handle: 'mr-sasikumar-k',
    icon: <FiLinkedin />,
    href: PROFILE.linkedin,
    color: '#0a66c2',
    desc: 'System Engineer @ TCS · 2,060+ followers',
  },
  {
    name: 'LeetCode',
    handle: 'SASIKUMAR-K',
    icon: <SiLeetcode />,
    href: PROFILE.leetcode,
    color: '#ffa116',
    desc: '600+ problems solved · 1,501 Contest Rating',
  },
  {
    name: 'Instagram',
    handle: '@mr.sasikumar.k',
    icon: <FiInstagram />,
    href: PROFILE.instagram,
    color: '#e1306c',
    desc: 'Moments, clubs & life behind the screen',
  },
];

export default function Social() {
  const { showToast } = useNexus();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const copyValue = (label, value) => {
    navigator.clipboard?.writeText(value);
    soundEngine.playSuccess();
    showToast(`Copied ${label}: ${value}`);
  };

  const downloadVCard = () => {
    const vcf = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${PROFILE.name}`,
      'ORG:Tata Consultancy Services (TCS)',
      'TITLE:System Engineer | Full-Stack & Cloud Architect',
      `TEL;TYPE=CELL:${PROFILE.phoneRaw}`,
      `EMAIL;TYPE=INTERNET:${PROFILE.email}`,
      `URL:${PROFILE.portfolioUrl}`,
      'ADR;TYPE=WORK:;;Chennai;Tamil Nadu;;India',
      'END:VCARD',
    ].join('\n');
    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Sasikumar_K_Contact.vcf';
    a.click();
    URL.revokeObjectURL(url);
    soundEngine.playSuccess();
    showToast('Downloaded Sasikumar_K_Contact.vcf');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('https://formspree.io/f/xbdpnord', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        soundEngine.playSuccess();
        setSent(true);
        showToast('Transmission delivered! Sasikumar will reply within 24h.');
        setTimeout(() => setSent(false), 4500);
        setForm({ name: '', email: '', message: '' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <div className="section-wrapper">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot" /> CHAPTER 09 // GLOBAL COMMS HUB
        </span>
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Initiate <em className="serif-italic gradient-text">Connection</em>
        </motion.h1>
        <p className="section-lead">
          Building something ambitious, hiring for high-impact engineering, or want to talk systems &amp; chess? Reach out directly — response SLA under 24 hours.
        </p>

        <div className="social-page-grid">
          {/* LEFT — Social Portals + Direct Comms */}
          <div className="social-left-col">
            <div className="social-cards-list">
              {SOCIALS.map((s, i) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="social-row-card nexus-glass"
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ x: 6 }}
                  style={{ '--sc': s.color }}
                >
                  <div
                    className="src-icon-wrap"
                    style={{ background: `${s.color}18`, border: `1px solid ${s.color}44` }}
                  >
                    <span style={{ color: s.color }}>{s.icon}</span>
                  </div>
                  <div className="src-info">
                    <h4>{s.name}</h4>
                    <p className="mono">{s.handle}</p>
                    <p className="src-desc">{s.desc}</p>
                  </div>
                  <FiArrowUpRight className="src-arrow" style={{ color: s.color }} />
                </motion.a>
              ))}
            </div>

            {/* Direct Telemetry + 1-Click Copy + vCard */}
            <div className="contact-details-box nexus-glass">
              <div className="contact-detail-row">
                <span className="cd-icon">
                  <FiMail />
                </span>
                <div className="cd-mid">
                  <div className="cd-top-line">
                    <p className="cd-label mono">DIRECT EMAIL</p>
                    <button
                      type="button"
                      className="cd-copy-btn mono"
                      onClick={() => copyValue('Email', PROFILE.email)}
                    >
                      <FiCopy /> Copy
                    </button>
                  </div>
                  <a href={`mailto:${PROFILE.email}`} className="cd-value">
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="contact-detail-row">
                <span className="cd-icon">
                  <FiPhone />
                </span>
                <div className="cd-mid">
                  <div className="cd-top-line">
                    <p className="cd-label mono">VOICE / WHATSAPP</p>
                    <button
                      type="button"
                      className="cd-copy-btn mono"
                      onClick={() => copyValue('Phone', PROFILE.phone)}
                    >
                      <FiCopy /> Copy
                    </button>
                  </div>
                  <a href={`tel:${PROFILE.phoneRaw}`} className="cd-value">
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="contact-detail-row">
                <span className="cd-icon">
                  <FiMapPin />
                </span>
                <div className="cd-mid">
                  <p className="cd-label mono">COORDINATES</p>
                  <p className="cd-value">
                    {PROFILE.location} <span className="mono cd-coords">({PROFILE.coords})</span>
                  </p>
                </div>
              </div>

              <button type="button" className="vcard-btn mono" onClick={downloadVCard}>
                <FiDownload /> Download Digital Business Card (.vcf)
              </button>
            </div>
          </div>

          {/* RIGHT — Direct Transmission Form */}
          <motion.div
            className="contact-form-col nexus-glass"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="form-header">
              <span className="mono form-tag">// DIRECT_TRANSMISSION_CHANNEL</span>
              <h3>Send a Direct Message</h3>
              <p>Delivered straight to my inbox — typical response within 24 hours.</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="c-name">Your Name</label>
                  <input
                    id="c-name"
                    type="text"
                    placeholder="Ada Lovelace"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="c-email">Email Address</label>
                  <input
                    id="c-email"
                    type="email"
                    placeholder="ada@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="c-msg">Message Payload</label>
                <textarea
                  id="c-msg"
                  placeholder="Tell me about your engineering role, project idea, or collaboration..."
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>

              <motion.button
                type="submit"
                className={`submit-btn ${sent ? 'sent' : ''}`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
              >
                {sent ? (
                  <>✓ Transmission Sent!</>
                ) : loading ? (
                  <>
                    <span className="spinner" /> Transmitting...
                  </>
                ) : (
                  <>
                    <FiSend /> Transmit Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
}
