// charts.jsx — SVG charts. Exposes to window.
const { useState: useStateC } = React;

// ---------- area + line revenue chart ----------
function AreaChart({ data, height = 220, accent = 'var(--accent)', secondary, labels }) {
  const w = 720, h = height, padX = 12, padTop = 18, padBot = 30;
  const max = Math.max(...data, ...(secondary || [])) * 1.18;
  const xs = i => padX + (i * (w - padX * 2)) / (data.length - 1);
  const ys = v => padTop + (1 - v / max) * (h - padTop - padBot);
  const line = arr => arr.map((v, i) => `${i === 0 ? 'M' : 'L'}${xs(i)},${ys(v)}`).join(' ');
  const area = `${line(data)} L${xs(data.length - 1)},${h - padBot} L${xs(0)},${h - padBot} Z`;
  const [hi, setHi] = useStateC(null);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height, display: 'block', overflow: 'visible' }}>
      <defs>
        <linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.20" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((g, i) => (
        <line key={i} x1={padX} x2={w - padX} y1={padTop + g * (h - padTop - padBot)} y2={padTop + g * (h - padTop - padBot)} stroke="var(--border)" strokeWidth="1" strokeDasharray="3 5" />
      ))}
      <path d={area} fill="url(#areaG)" />
      {secondary && <path d={line(secondary)} fill="none" stroke="var(--clay)" strokeWidth="2.2" strokeDasharray="5 5" strokeLinecap="round" opacity="0.7" />}
      <path d={line(data)} fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((v, i) => (
        <g key={i} onMouseEnter={() => setHi(i)} onMouseLeave={() => setHi(null)} style={{ cursor: 'pointer' }}>
          <rect x={xs(i) - 18} y={0} width={36} height={h - padBot} fill="transparent" />
          <circle cx={xs(i)} cy={ys(v)} r={hi === i ? 6 : 4} fill="var(--surface)" stroke={accent} strokeWidth="3" />
          {labels && <text x={xs(i)} y={h - 8} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text-3)">{labels[i]}</text>}
          {hi === i && (
            <g>
              <rect x={xs(i) - 28} y={ys(v) - 34} width="56" height="22" rx="6" fill="var(--sidebar-bg)" />
              <text x={xs(i)} y={ys(v) - 19} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">₹{v}Cr</text>
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

// ---------- donut ----------
function Donut({ segments, size = 168, thickness = 26, centerLabel, centerSub }) {
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((a, s) => a + s.v, 0) || 1;
  let offset = 0;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-inset)" strokeWidth={thickness} />
        {segments.map((s, i) => {
          const len = (s.v / total) * c;
          const el = (
            <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.color} strokeWidth={thickness}
              strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset} strokeLinecap="butt"
              style={{ transition: 'stroke-dasharray .6s ease' }} />
          );
          offset += len;
          return el;
        })}
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center' }}>
        <div>
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-1px', lineHeight: 1 }} className="num">{centerLabel}</div>
          {centerSub && <div style={{ fontSize: 11.5, color: 'var(--text-2)', marginTop: 3, fontWeight: 600 }}>{centerSub}</div>}
        </div>
      </div>
    </div>
  );
}

// ---------- horizontal funnel bars ----------
function Funnel({ data }) {
  const max = data[0].v;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
      {data.map((d, i) => {
        const pct = (d.v / max) * 100;
        const conv = i === 0 ? 100 : Math.round((d.v / data[i - 1].v) * 100);
        return (
          <div key={d.stage}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}>
              <span style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{d.stage}</span>
              <span className="num" style={{ color: 'var(--text-2)' }}>{d.v} {i > 0 && <span style={{ color: 'var(--text-3)', fontSize: 11.5 }}>· {conv}%</span>}</span>
            </div>
            <div style={{ height: 10, background: 'var(--surface-inset)', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ width: pct + '%', height: '100%', borderRadius: 99,
                background: `linear-gradient(90deg, var(--accent-deep), var(--accent))`,
                transition: 'width .7s cubic-bezier(.16,1,.3,1)' }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---------- vertical mini bars ----------
function MiniBars({ data, accent = 'var(--accent)', height = 56 }) {
  const max = Math.max(...data) || 1;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height }}>
      {data.map((v, i) => (
        <div key={i} style={{ flex: 1, height: (v / max) * 100 + '%', background: accent, borderRadius: 3, opacity: 0.35 + 0.65 * (v / max) }} />
      ))}
    </div>
  );
}

// ---------- sparkline ----------
function Sparkline({ data, color = 'var(--accent)', w = 110, h = 34 }) {
  const max = Math.max(...data), min = Math.min(...data);
  const xs = i => (i * w) / (data.length - 1);
  const ys = v => h - ((v - min) / (max - min || 1)) * (h - 4) - 2;
  const d = data.map((v, i) => `${i === 0 ? 'M' : 'L'}${xs(i)},${ys(v)}`).join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: 'visible' }}>
      <path d={`${d} L${w},${h} L0,${h} Z`} fill={color} opacity="0.10" />
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ---------- progress bar ----------
function Progress({ value, color = 'var(--accent)', height = 8, bg = 'var(--surface-inset)' }) {
  return (
    <div style={{ height, background: bg, borderRadius: 99, overflow: 'hidden', width: '100%' }}>
      <div style={{ width: Math.min(100, value * 100) + '%', height: '100%', background: color, borderRadius: 99, transition: 'width .6s ease' }} />
    </div>
  );
}

// ---------- radial countdown timer ----------
function RadialTimer({ fraction, size = 120, thickness = 9, color, label, sub }) {
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-inset)" strokeWidth={thickness} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={thickness}
          strokeDasharray={c} strokeDashoffset={c * (1 - fraction)} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s linear' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center' }}>
        <div>
          <div className="mono" style={{ fontSize: 21, fontWeight: 700, letterSpacing: '-.5px', lineHeight: 1 }}>{label}</div>
          {sub && <div style={{ fontSize: 10.5, color: 'var(--text-2)', marginTop: 3, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px' }}>{sub}</div>}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { AreaChart, Donut, Funnel, MiniBars, Sparkline, Progress, RadialTimer });
