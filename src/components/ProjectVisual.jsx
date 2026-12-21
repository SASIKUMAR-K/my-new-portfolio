import './ProjectVisual.css';

function pickVariant(title, type) {
  const t = title.toLowerCase();
  if (type === 'core' || t.includes('traffic') || t.includes('voice') || t.includes('solar') || t.includes('gas')) {
    return 'circuit';
  }
  if (t.includes('ai twin') || t.includes('ci/cd')) return 'neural';
  if (t.includes('qr') || t.includes('short link')) return 'matrix';
  if (t.includes('banking') || t.includes('shopping') || t.includes('cgpa')) return 'analytics';
  return 'portal';
}

export default function ProjectVisual({ title, color = '#8b5cf6', index = 0, live, type = 'dev' }) {
  const variant = pickVariant(title, type);
  const hostLabel = live
    ? live.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : type === 'core'
      ? 'silicon://embedded-ml.core'
      : 'github.com/SASIKUMAR-K';

  return (
    <div className="pv-shell" style={{ '--pv': color }}>
      <div className="pv-chrome">
        <div className="pv-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="pv-url mono">{hostLabel}</span>
        <span className="pv-idx mono">0{index + 1}</span>
      </div>

      <div className="pv-canvas">
        {variant === 'neural' && (
          <svg viewBox="0 0 320 120" className="pv-svg" aria-hidden="true">
            <defs>
              <linearGradient id={`ng-${index}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={color} />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
            <path
              d="M 16 62 Q 60 18, 106 62 T 196 62 T 304 62"
              fill="none"
              stroke={`url(#ng-${index})`}
              strokeWidth="2.8"
            />
            <path
              d="M 16 62 Q 60 104, 106 62 T 196 62 T 304 62"
              fill="none"
              stroke={color}
              strokeOpacity="0.45"
              strokeWidth="1.6"
            />
            {[42, 106, 170, 234, 286].map((cx, i) => (
              <g key={cx}>
                <circle cx={cx} cy="62" r="11" fill="rgba(10,14,28,0.9)" stroke={color} strokeWidth="1.8" />
                <circle cx={cx} cy="62" r="3.8" fill={i % 2 === 0 ? '#22d3ee' : color} />
              </g>
            ))}
          </svg>
        )}

        {variant === 'portal' && (
          <svg viewBox="0 0 320 120" className="pv-svg" aria-hidden="true">
            <rect x="20" y="16" width="155" height="88" rx="10" fill={color} fillOpacity="0.16" stroke={color} strokeOpacity="0.55" />
            <rect x="32" y="28" width="76" height="10" rx="5" fill={color} />
            <rect x="32" y="45" width="122" height="7" rx="3.5" fill="currentColor" fillOpacity="0.35" />
            <rect x="32" y="57" width="98" height="7" rx="3.5" fill="currentColor" fillOpacity="0.22" />
            <rect x="32" y="76" width="58" height="16" rx="8" fill="#22d3ee" fillOpacity="0.8" />
            <rect x="188" y="16" width="112" height="40" rx="9" fill="currentColor" fillOpacity="0.06" stroke={color} strokeOpacity="0.38" />
            <rect x="188" y="64" width="112" height="40" rx="9" fill="currentColor" fillOpacity="0.06" stroke="#22d3ee" strokeOpacity="0.38" />
            <circle cx="208" cy="36" r="8" fill={color} fillOpacity="0.7" />
            <circle cx="208" cy="84" r="8" fill="#22d3ee" fillOpacity="0.7" />
            <rect x="224" y="32" width="60" height="7" rx="3.5" fill="currentColor" fillOpacity="0.3" />
            <rect x="224" y="80" width="60" height="7" rx="3.5" fill="currentColor" fillOpacity="0.3" />
          </svg>
        )}

        {variant === 'matrix' && (
          <svg viewBox="0 0 320 120" className="pv-svg" aria-hidden="true">
            <rect x="26" y="18" width="84" height="84" rx="12" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="1.6" />
            <rect x="38" y="30" width="22" height="22" rx="4" fill="none" stroke={color} strokeWidth="2.5" />
            <rect x="76" y="30" width="22" height="22" rx="4" fill="none" stroke="#22d3ee" strokeWidth="2.5" />
            <rect x="38" y="68" width="22" height="22" rx="4" fill="none" stroke="#22d3ee" strokeWidth="2.5" />
            <rect x="78" y="70" width="8" height="8" fill={color} />
            <rect x="90" y="82" width="8" height="8" fill={color} />
            <line x1="126" y1="60" x2="182" y2="60" stroke={color} strokeWidth="2" strokeDasharray="4 4" />
            <rect x="188" y="34" width="106" height="52" rx="12" fill="currentColor" fillOpacity="0.06" stroke="#22d3ee" strokeOpacity="0.55" />
            <rect x="202" y="48" width="76" height="9" rx="4.5" fill="#22d3ee" fillOpacity="0.8" />
            <rect x="202" y="64" width="52" height="7" rx="3.5" fill="currentColor" fillOpacity="0.3" />
          </svg>
        )}

        {variant === 'analytics' && (
          <svg viewBox="0 0 320 120" className="pv-svg" aria-hidden="true">
            {[
              { x: 32, h: 38, c: color },
              { x: 66, h: 58, c: '#22d3ee' },
              { x: 100, h: 46, c: color },
              { x: 134, h: 74, c: '#22d3ee' },
              { x: 168, h: 64, c: color },
            ].map((b) => (
              <rect
                key={b.x}
                x={b.x}
                y={98 - b.h}
                width="22"
                height={b.h}
                rx="6"
                fill={b.c}
                fillOpacity="0.78"
              />
            ))}
            <rect x="210" y="24" width="88" height="74" rx="12" fill={color} fillOpacity="0.14" stroke={color} strokeOpacity="0.5" />
            <circle cx="254" cy="54" r="17" fill="none" stroke="#22d3ee" strokeWidth="4" strokeDasharray="78 30" />
            <rect x="228" y="80" width="52" height="7" rx="3.5" fill="currentColor" fillOpacity="0.35" />
          </svg>
        )}

        {variant === 'circuit' && (
          <svg viewBox="0 0 320 120" className="pv-svg" aria-hidden="true">
            <rect x="118" y="24" width="84" height="72" rx="12" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="2" />
            <rect x="136" y="40" width="48" height="40" rx="6" fill="rgba(10,14,28,0.85)" stroke="#22d3ee" strokeWidth="1.5" />
            <circle cx="160" cy="60" r="9" fill={color} />
            {[36, 60, 84].map((y) => (
              <g key={y}>
                <line x1="34" y1={y} x2="118" y2={y} stroke={color} strokeWidth="1.8" />
                <circle cx="34" cy={y} r="4.5" fill="#22d3ee" />
                <line x1="202" y1={y} x2="286" y2={y} stroke="#22d3ee" strokeWidth="1.8" />
                <circle cx="286" cy={y} r="4.5" fill={color} />
              </g>
            ))}
          </svg>
        )}
      </div>
    </div>
  );
}
