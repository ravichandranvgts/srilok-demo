// ui.jsx — shared UI primitives. Exposes to window.
const { useState, useEffect, useRef, useCallback } = React;

// ---------- icons (lucide-style, 24 viewBox) ----------
const ICONS = {
  dashboard: 'M3 13h8V3H3v10Zm0 8h8v-6H3v6Zm10 0h8V11h-8v10Zm0-18v6h8V3h-8Z',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 13h6M9 17h6',
  card: 'M2 5h20v14H2zM2 10h20',
  percent: 'M19 5 5 19M9 6.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM20 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  chart: 'M3 3v18h18M7 16V11M12 16V8M17 16v-4',
  briefcase: 'M4 7h16v13H4zM16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M4 12h16',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z|M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  chevDown: 'M6 9l6 6 6-6',
  chevRight: 'M9 18l6-6-6-6',
  chevLeft: 'M15 18l-6-6 6-6',
  plus: 'M12 5v14M5 12h14',
  filter: 'M22 3H2l8 9.46V19l4 2v-8.54z',
  x: 'M18 6 6 18M6 6l12 12',
  check: 'M20 6 9 17l-5-5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2',
  phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z',
  mail: 'M4 4h16v16H4zM22 6l-10 7L2 6',
  pin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  calendar: 'M3 4h18v18H3zM3 10h18M8 2v4M16 2v4',
  arrowUp: 'M12 19V5M5 12l7-7 7 7',
  arrowDown: 'M12 5v14M19 12l-7 7-7-7',
  more: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  sliders: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
  layout: 'M3 3h18v18H3zM9 3v18M3 9h6',
  building: 'M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18ZM6 12H4a2 2 0 0 0-2 2v8h4M18 9h2a2 2 0 0 1 2 2v11h-4M10 6h4M10 10h4M10 14h4M10 18h4',
  trend: 'M22 7l-8.5 8.5-5-5L2 17M16 7h6v6',
  wallet: 'M21 12V7H5a2 2 0 0 1 0-4h14v4M3 5v14a2 2 0 0 0 2 2h16v-5M18 12a2 2 0 0 0 0 4h4v-4Z',
  userCheck: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM16 11l2 2 4-4',
  star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z',
  msg: 'M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-4-1L3 20l1.1-5A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5Z',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  edit: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z',
  sparkle: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 4v3M5 17v3M20.5 18.5h-3M6.5 4.5h-3',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
  receipt: 'M5 2v20l2-1.5L9 22l2-1.5L13 22l2-1.5L17 22l2-1.5V2l-2 1.5L15 2l-2 1.5L11 2 9 3.5 7 2 5 3.5ZM8 8h8M8 12h8M8 16h5',
  bolt: 'M13 2 3 14h9l-1 8 10-12h-9z',
  doc: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6',
  alert: 'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0ZM12 9v4M12 17h.01',
  home: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10',
  external: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3',
  refresh: 'M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0 1 14.8-3.4L23 10M1 14l4.7 4.4A9 9 0 0 0 20.5 15',
  dot: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
};
function Icon({ name, size = 18, stroke = 2, fill = false, style, className }) {
  const d = ICONS[name] || ICONS.dot || '';
  const parts = d.split('|');
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'}
         stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
         style={{ flexShrink: 0, ...style }} className={className}>
      {parts.map((p, i) => <path key={i} d={p} />)}
    </svg>
  );
}

// ---------- status pill ----------
const STATUS_MAP = {
  Available: ['--st-available', '--st-available-bg'],
  Blocked: ['--st-blocked', '--st-blocked-bg'],
  Booked: ['--st-booked', '--st-booked-bg'],
  Sold: ['--st-sold', '--st-sold-bg'],
  Cancelled: ['--st-cancelled', '--st-cancelled-bg'],
  Active: ['--st-available', '--st-available-bg'],
  Converted: ['--st-booked', '--st-booked-bg'],
  Expired: ['--st-cancelled', '--st-cancelled-bg'],
  Confirmed: ['--st-available', '--st-available-bg'],
  'Pending Approval': ['--st-blocked', '--st-blocked-bg'],
  Completed: ['--st-sold', '--st-sold-bg'],
  Pending: ['--st-blocked', '--st-blocked-bg'],
  Approved: ['--st-booked', '--st-booked-bg'],
  Paid: ['--st-available', '--st-available-bg'],
  Cleared: ['--st-available', '--st-available-bg'],
  Processing: ['--st-blocked', '--st-blocked-bg'],
  New: ['--st-booked', '--st-booked-bg'],
  Contacted: ['--st-blocked', '--st-blocked-bg'],
  'Visit Scheduled': ['--clay', '--clay-soft'],
  Interested: ['--st-available', '--st-available-bg'],
  Lost: ['--st-cancelled', '--st-cancelled-bg'],
};
function Status({ s, dot = true, size = 'md' }) {
  const [fg, bg] = STATUS_MAP[s] || ['--text-2', '--surface-inset'];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: size === 'sm' ? '2px 8px' : '3px 10px', borderRadius: 99,
      background: `var(${bg})`, color: `var(${fg})`,
      fontSize: size === 'sm' ? 11.5 : 12.5, fontWeight: 600, whiteSpace: 'nowrap',
      lineHeight: 1.4,
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 99, background: `var(${fg})` }} />}
      {s}
    </span>
  );
}

// ---------- buttons ----------
function Btn({ children, variant = 'primary', size = 'md', icon, iconRight, onClick, style, disabled, full }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    fontWeight: 600, borderRadius: 'var(--r-sm)', border: '1px solid transparent',
    cursor: disabled ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap', transition: 'all .15s ease',
    fontSize: size === 'sm' ? 13 : 14, padding: size === 'sm' ? '7px 12px' : '10px 16px',
    opacity: disabled ? 0.5 : 1, width: full ? '100%' : 'auto', fontFamily: 'inherit',
  };
  const variants = {
    primary: { background: 'var(--accent)', color: 'var(--accent-fg)', boxShadow: 'var(--sh-sm)' },
    deep: { background: 'var(--sidebar-bg)', color: '#fff' },
    soft: { background: 'var(--accent-soft)', color: 'var(--accent-deep)' },
    ghost: { background: 'transparent', color: 'var(--text-2)' },
    outline: { background: 'var(--surface)', color: 'var(--text)', borderColor: 'var(--border-strong)' },
    danger: { background: 'var(--st-cancelled-bg)', color: 'var(--st-cancelled)' },
    clay: { background: 'var(--clay)', color: '#fff' },
  };
  const [hover, setHover] = useState(false);
  const hov = hover && !disabled ? { filter: 'brightness(0.96)', transform: 'translateY(-1px)' } : {};
  return (
    <button onClick={disabled ? undefined : onClick} style={{ ...base, ...variants[variant], ...hov, ...style }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {icon && <Icon name={icon} size={size === 'sm' ? 15 : 17} stroke={2.2} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 15 : 17} stroke={2.2} />}
    </button>
  );
}

function IconBtn({ name, onClick, active, size = 18, title, badge, style }) {
  const [h, setH] = useState(false);
  return (
    <button title={title} onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{
      position: 'relative', display: 'grid', placeItems: 'center', width: 38, height: 38,
      borderRadius: 'var(--r-sm)', border: '1px solid transparent',
      background: active || h ? 'var(--surface-inset)' : 'transparent',
      color: active ? 'var(--accent)' : 'var(--text-2)', cursor: 'pointer', transition: 'all .15s', ...style,
    }}>
      <Icon name={name} size={size} />
      {badge && <span style={{ position: 'absolute', top: 6, right: 6, minWidth: 7, height: 7, borderRadius: 99, background: 'var(--clay)' }} />}
    </button>
  );
}

// ---------- card ----------
function Card({ children, style, pad = true, className, onClick, hover }) {
  const [h, setH] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} className={className} style={{
      background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)',
      boxShadow: h && hover ? 'var(--sh)' : 'var(--sh-sm)', padding: pad ? 'var(--pad)' : 0,
      transition: 'box-shadow .18s, transform .18s, border-color .18s',
      transform: h && hover ? 'translateY(-2px)' : 'none',
      borderColor: h && hover ? 'var(--border-strong)' : 'var(--border)',
      cursor: onClick ? 'pointer' : 'default', ...style,
    }}>{children}</div>
  );
}

// ---------- avatar ----------
const AV_COLORS = ['#1f6f54', '#2f6fb3', '#c0673a', '#6d5bbf', '#3c4257', '#b5483f'];
function Avatar({ name, initials, size = 34, id }) {
  const ini = initials || (name || '?').split(' ').map(w => w[0]).slice(0, 2).join('');
  const idx = (id || name || '').split('').reduce((a, c) => a + c.charCodeAt(0), 0) % AV_COLORS.length;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: AV_COLORS[idx], color: '#fff', display: 'grid', placeItems: 'center',
      fontWeight: 700, fontSize: size * 0.38, letterSpacing: '-.3px',
    }}>{ini.toUpperCase()}</div>
  );
}

// ---------- section header ----------
function SectionTitle({ icon, title, sub, right }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 16, gap: 16, flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {icon && <div style={{ width: 38, height: 38, borderRadius: 'var(--r-sm)', background: 'var(--accent-soft)', color: 'var(--accent-deep)', display: 'grid', placeItems: 'center' }}><Icon name={icon} size={20} /></div>}
        <div>
          <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: '-.4px' }}>{title}</div>
          {sub && <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 1 }}>{sub}</div>}
        </div>
      </div>
      {right}
    </div>
  );
}

// ---------- segmented tabs ----------
function Segmented({ options, value, onChange, size = 'md' }) {
  return (
    <div style={{ display: 'inline-flex', background: 'var(--surface-inset)', borderRadius: 'var(--r-sm)', padding: 3, gap: 2 }}>
      {options.map(o => {
        const val = typeof o === 'string' ? o : o.value;
        const label = typeof o === 'string' ? o : o.label;
        const active = val === value;
        return (
          <button key={val} onClick={() => onChange(val)} style={{
            border: 'none', borderRadius: 'calc(var(--r-sm) - 2px)', cursor: 'pointer',
            padding: size === 'sm' ? '5px 11px' : '7px 14px', fontSize: size === 'sm' ? 12.5 : 13.5, fontWeight: 600,
            background: active ? 'var(--surface)' : 'transparent', color: active ? 'var(--text)' : 'var(--text-2)',
            boxShadow: active ? 'var(--sh-sm)' : 'none', transition: 'all .15s', fontFamily: 'inherit',
            display: 'inline-flex', alignItems: 'center', gap: 6,
          }}>{label}</button>
        );
      })}
    </div>
  );
}

// ---------- modal ----------
function Modal({ open, onClose, children, width = 560, title, sub, icon }) {
  useEffect(() => {
    if (!open) return;
    const h = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  if (!open) return null;
  return ReactDOM.createPortal((
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(20,18,12,.42)', backdropFilter: 'blur(3px)',
      zIndex: 200, display: 'grid', placeItems: 'center', padding: 24,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: 'var(--surface)', borderRadius: 'var(--r-xl)', width: '100%', maxWidth: width,
        maxHeight: '90vh', overflow: 'auto', boxShadow: 'var(--sh-pop)', animation: 'scaleIn .2s ease',
      }}>
        {title && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '22px 24px', borderBottom: '1px solid var(--border)' }}>
            {icon && <div style={{ width: 40, height: 40, borderRadius: 'var(--r-sm)', background: 'var(--accent-soft)', color: 'var(--accent-deep)', display: 'grid', placeItems: 'center' }}><Icon name={icon} size={20} /></div>}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: '-.3px' }}>{title}</div>
              {sub && <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 1 }}>{sub}</div>}
            </div>
            <IconBtn name="x" onClick={onClose} />
          </div>
        )}
        {children}
      </div>
    </div>
  ), document.body);
}

// ---------- drawer (right) ----------
function Drawer({ open, onClose, children, width = 460 }) {
  useEffect(() => {
    if (!open) return;
    const h = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  if (!open) return null;
  return ReactDOM.createPortal((
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(20,18,12,.42)', backdropFilter: 'blur(3px)', zIndex: 200 }}>
      <div onClick={e => e.stopPropagation()} style={{
        position: 'absolute', top: 0, right: 0, height: '100%', width, maxWidth: '94vw',
        background: 'var(--surface)', boxShadow: 'var(--sh-pop)', overflow: 'auto', animation: 'slideInRight .26s cubic-bezier(.16,1,.3,1)',
      }}>{children}</div>
    </div>
  ), document.body);
}

// ---------- field ----------
function Field({ label, children, hint }) {
  return (
    <label style={{ display: 'block' }}>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', marginBottom: 6 }}>{label}</div>
      {children}
      {hint && <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 5 }}>{hint}</div>}
    </label>
  );
}
const inputStyle = {
  width: '100%', padding: '10px 12px', borderRadius: 'var(--r-sm)', border: '1px solid var(--border-strong)',
  background: 'var(--surface-2)', fontSize: 14, color: 'var(--text)', outline: 'none', fontFamily: 'inherit',
};
function TextInput(props) {
  const [f, setF] = useState(false);
  return <input {...props} style={{ ...inputStyle, borderColor: f ? 'var(--accent)' : 'var(--border-strong)', boxShadow: f ? '0 0 0 3px var(--accent-soft)' : 'none', ...props.style }}
    onFocus={() => setF(true)} onBlur={() => setF(false)} />;
}
function SelectInput({ options, value, onChange, style }) {
  return (
    <div style={{ position: 'relative' }}>
      <select value={value} onChange={e => onChange(e.target.value)} style={{ ...inputStyle, appearance: 'none', paddingRight: 34, cursor: 'pointer', ...style }}>
        {options.map(o => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
      </select>
      <span style={{ position: 'absolute', right: 11, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-2)' }}><Icon name="chevDown" size={16} /></span>
    </div>
  );
}

// ---------- empty / divider ----------
function Divider({ v, style }) {
  return <div style={{ background: 'var(--border)', ...(v ? { width: 1, alignSelf: 'stretch' } : { height: 1, width: '100%' }), ...style }} />;
}

// ---------- delta chip ----------
function Delta({ v, suffix = '%' }) {
  const up = v >= 0;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 12.5, fontWeight: 700,
      color: up ? 'var(--st-available)' : 'var(--st-cancelled)' }}>
      <Icon name={up ? 'arrowUp' : 'arrowDown'} size={13} stroke={2.6} />{Math.abs(v)}{suffix}
    </span>
  );
}

Object.assign(window, {
  Icon, Status, STATUS_MAP, Btn, IconBtn, Card, Avatar, SectionTitle, Segmented,
  Modal, Drawer, Field, TextInput, SelectInput, inputStyle, Divider, Delta,
});
