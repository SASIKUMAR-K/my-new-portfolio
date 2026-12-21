import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGithub,
  FiExternalLink,
  FiUsers,
  FiX,
  FiCode,
  FiCpu,
  FiSearch,
  FiLayers,
  FiArrowRight,
  FiFolder,
} from 'react-icons/fi';
import PageWrapper from '../components/PageWrapper';
import ProjectVisual from '../components/ProjectVisual';
import { DEV_PROJECTS, CORE_PROJECTS, VAULT_REPOS, PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';
import './Projects.css';

function ProjectCard({ p, i, type, onSelect }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      className="proj-card"
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.05 }}
      whileHover={{ y: -6 }}
      onMouseMove={handleMouseMove}
      onClick={() => {
        soundEngine.playOpen();
        onSelect({ ...p, type });
      }}
      style={{ '--pc': p.color }}
      data-cursor="X-RAY"
    >
      <div className="proj-spotlight" />
      <ProjectVisual title={p.title} color={p.color} index={i} live={p.live} type={type} />
      <div className="proj-card-top">
        <div className="proj-header-row">
          <div
            className="proj-icon-wrap"
            style={{ background: `${p.color}18`, border: `1px solid ${p.color}38` }}
          >
            {type === 'dev' ? <FiCode style={{ color: p.color }} /> : <FiCpu style={{ color: p.color }} />}
          </div>
          <div className="proj-badges-right">
            {p.live && <span className="proj-live-pill mono">● LIVE</span>}
            {p.badge && (
              <span
                className="proj-badge"
                style={{
                  background: `${p.badgeColor}18`,
                  border: `1px solid ${p.badgeColor}44`,
                  color: p.badgeColor,
                }}
              >
                {p.badge}
              </span>
            )}
          </div>
        </div>
        <h3>{p.title}</h3>
        <p className="proj-desc">{p.desc}</p>
      </div>

      <div className="proj-card-bottom">
        {p.impact && <div className="proj-impact-line mono">⚡ {p.impact}</div>}
        <div className="proj-tags">
          {p.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <div className="proj-meta">
          <span className="proj-team mono">
            <FiUsers /> {p.team === 1 ? 'Solo Architect' : `Team of ${p.team}`}
          </span>
          <span className="proj-view-btn mono" style={{ color: p.color }}>
            Architecture X-Ray →
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [tab, setTab] = useState('dev');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const activeList = useMemo(() => {
    const base = tab === 'dev' ? DEV_PROJECTS : CORE_PROJECTS;
    const q = search.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [tab, search]);

  return (
    <PageWrapper>
      <div className="section-wrapper">
        <span className="section-eyebrow">
          <span className="section-eyebrow-dot" /> CHAPTER 04 // ARCHITECTURE X-RAY VAULT
        </span>
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Engineered <em className="serif-italic gradient-text">Shipments</em>
        </motion.h1>
        <p className="section-lead">
          20+ production web systems, multi-cloud CI/CD pipelines, CNN vision models, and embedded IoT machines — click any card for its full Architecture X-Ray.
        </p>

        {/* Controls Bar */}
        <div className="proj-controls-row">
          <div className="proj-tabs">
            <button
              type="button"
              className={`proj-tab ${tab === 'dev' ? 'active' : ''}`}
              onClick={() => {
                soundEngine.playClick();
                setTab('dev');
              }}
            >
              <FiCode /> Full-Stack &amp; Cloud
              <span className="tab-count">{DEV_PROJECTS.length}</span>
            </button>
            <button
              type="button"
              className={`proj-tab ${tab === 'core' ? 'active' : ''}`}
              onClick={() => {
                soundEngine.playClick();
                setTab('core');
              }}
            >
              <FiCpu /> AI / ML &amp; IoT Silicon
              <span className="tab-count">{CORE_PROJECTS.length}</span>
            </button>
            <button
              type="button"
              className={`proj-tab ${tab === 'vault' ? 'active' : ''}`}
              onClick={() => {
                soundEngine.playClick();
                setTab('vault');
              }}
            >
              <FiFolder /> Open-Source Vault
              <span className="tab-count">35+</span>
            </button>
          </div>

          {tab !== 'vault' && (
            <div className="proj-search-box">
              <FiSearch />
              <input
                type="text"
                placeholder="Filter by stack (React, Python, Arduino, Terraform...)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          {tab !== 'vault' ? (
            <motion.div
              key={tab}
              className="proj-grid"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
            >
              {activeList.map((p, i) => (
                <ProjectCard key={p.title} p={p} i={i} type={tab} onSelect={setSelected} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="vault"
              className="vault-section"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="vault-grid">
                {VAULT_REPOS.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="vault-card nexus-glass"
                  >
                    <div className="vc-head">
                      <FiGithub className="vc-gh" />
                      <span className="mono vc-stack">{repo.stack}</span>
                    </div>
                    <h4>{repo.name}</h4>
                    <p>{repo.desc}</p>
                    <span className="vc-open mono">
                      Inspect Repository <FiExternalLink />
                    </span>
                  </a>
                ))}
              </div>

              <div className="vault-all-banner nexus-glass">
                <div>
                  <span className="mono">// COMPLETE_GITHUB_INDEX</span>
                  <h3>Explore All 35+ Public Repositories on GitHub</h3>
                </div>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="vault-gh-btn mono"
                >
                  <FiGithub /> @SASIKUMAR-K <FiArrowRight />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Architecture X-Ray Modal */}
        <AnimatePresence>
          {selected && (
            <motion.div
              className="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                className="proj-modal"
                initial={{ scale: 0.9, opacity: 0, y: 24 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.92, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                style={{ borderColor: `${selected.color}55` }}
              >
                <div
                  className="modal-accent"
                  style={{ background: `linear-gradient(90deg, ${selected.color}, var(--accent2))` }}
                />
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                >
                  <FiX />
                </button>

                <div className="modal-header">
                  <div
                    className="proj-icon-wrap lg"
                    style={{
                      background: `${selected.color}18`,
                      border: `1px solid ${selected.color}44`,
                    }}
                  >
                    {selected.type === 'dev' ? (
                      <FiCode style={{ color: selected.color }} />
                    ) : (
                      <FiCpu style={{ color: selected.color }} />
                    )}
                  </div>
                  <div>
                    {selected.badge && (
                      <span
                        className="proj-badge"
                        style={{
                          background: `${selected.badgeColor}18`,
                          border: `1px solid ${selected.badgeColor}44`,
                          color: selected.badgeColor,
                        }}
                      >
                        {selected.badge}
                      </span>
                    )}
                    <h2>{selected.title}</h2>
                    <p className="modal-meta mono">
                      <FiUsers />{' '}
                      {selected.team === 1 ? 'Solo Project' : `Team of ${selected.team}`}
                      {selected.role && <> · Role: {selected.role}</>}
                    </p>
                  </div>
                </div>

                <p className="modal-desc">{selected.desc}</p>

                {selected.architecture && (
                  <div className="xray-box">
                    <span className="xray-label mono">
                      <FiLayers /> // SYSTEM_DATA_FLOW_BLUEPRINT
                    </span>
                    <div className="xray-pipeline">
                      {selected.architecture.map((node, idx) => (
                        <div key={node} className="xray-step">
                          <div className="xray-node">
                            <span className="xray-idx mono">0{idx + 1}</span>
                            <span>{node}</span>
                          </div>
                          {idx < selected.architecture.length - 1 && (
                            <span className="xray-arrow mono">→</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selected.impact && (
                  <div className="modal-impact mono">⚡ Impact :: {selected.impact}</div>
                )}

                <div className="modal-tags">
                  {selected.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="modal-links">
                  {selected.live && (
                    <a
                      href={selected.live}
                      target="_blank"
                      rel="noreferrer"
                      className="modal-btn primary"
                      style={{
                        background: `linear-gradient(135deg, ${selected.color}, var(--accent2))`,
                      }}
                    >
                      <FiExternalLink /> Launch Live App
                    </a>
                  )}
                  {selected.live2 && (
                    <a
                      href={selected.live2}
                      target="_blank"
                      rel="noreferrer"
                      className="modal-btn primary"
                      style={{
                        background: `linear-gradient(135deg, ${selected.color}, var(--accent2))`,
                      }}
                    >
                      <FiExternalLink /> Launch App 2
                    </a>
                  )}
                  {selected.code && (
                    <a
                      href={`https://${selected.code.replace('https://', '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="modal-btn secondary"
                    >
                      <FiGithub /> Source Code
                    </a>
                  )}
                  {selected.code2 && (
                    <a
                      href={`https://${selected.code2.replace('https://', '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="modal-btn secondary"
                    >
                      <FiGithub /> Source Code 2
                    </a>
                  )}
                  {selected.demo && (
                    <a
                      href={selected.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="modal-btn secondary"
                    >
                      <FiExternalLink /> Watch Demo
                    </a>
                  )}
                  {selected.doc && (
                    <a
                      href={selected.doc}
                      target="_blank"
                      rel="noreferrer"
                      className="modal-btn secondary"
                    >
                      <FiExternalLink /> Technical Doc
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
}
