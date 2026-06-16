// app.jsx — shell: sidebar, topbar, routing, role switcher, tweaks, flow modals
const { useState: useApp, useEffect: useAppE } = React;

const ACCENTS = {
  '#1f6f54': { d: '#164a3a', s: '#e4efe9', s2: '#d2e6dd' },
  '#2f6fb3': { d: '#21507f', s: '#e6eef7', s2: '#d3e2f1' },
  '#7a5cc0': { d: '#583c98', s: '#efe9f8', s2: '#e1d6f1' },
  '#c0673a': { d: '#9a4f2a', s: '#f8e9e1', s2: '#f1d8cb' },
};
const FONTS = {
  'Hanken Grotesk': "'Hanken Grotesk', system-ui, sans-serif",
  'Space Grotesk': "'Space Grotesk', system-ui, sans-serif",
  'Plus Jakarta Sans': "'Plus Jakarta Sans', system-ui, sans-serif",
  'Figtree': "'Figtree', system-ui, sans-serif",
};

const NAV_GROUPS = [
  { group: 'OVERVIEW', items: [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'reports', label: 'Reports', icon: 'chart' },
  ] },
  { group: 'PORTFOLIO', items: [
    { id: 'projects', label: 'Projects', icon: 'building' },
    { id: 'inventory', label: 'Plot Inventory', icon: 'grid' },
  ] },
  { group: 'SALES', items: [
    { id: 'leads', label: 'Leads', icon: 'users' },
    { id: 'clients', label: 'Clients', icon: 'userCheck' },
    { id: 'bookings', label: 'Bookings', icon: 'file' },
    { id: 'payments', label: 'Payments', icon: 'card' },
    { id: 'commissions', label: 'Commissions', icon: 'percent' },
  ] },
  { group: 'MANAGEMENT', items: [
    { id: 'team', label: 'Brokers & Agents', icon: 'briefcase' },
  ] },
];
const TITLES = {
  dashboard: ['Dashboard', 'Welcome back, Aditya — here is your portfolio today'],
  projects: ['Project Management', 'Project masters, assignment and lifecycle'],
  inventory: ['Plot Inventory', 'Browse, filter and manage plot allocation'],
  leads: ['Leads', 'Track prospects from enquiry to booking'],
  clients: ['Client Management', 'Customer records, visits and follow-ups'],
  bookings: ['Bookings & Blocking', 'Reservations, approvals and documents'],
  payments: ['Payments', 'Collections, schedules and receipts'],
  commissions: ['Commissions', 'Broker & agent payouts'],
  reports: ['Reports', 'Analytics across projects and teams'],
  team: ['Broker & Agent Management', 'Onboard, assign and control access'],
  Broker: ['Broker Workspace', 'Your assigned projects, plots and clients'],
  Agent: ['Agent Workspace', 'Your assigned projects, plots and clients'],
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#1f6f54",
  "font": "Hanken Grotesk",
  "density": "comfortable",
  "sidebar": "dark"
}/*EDITMODE-END*/;

function Sidebar({ route, go, role, setRole, collapsed, sidebarTheme }) {
  const light = sidebarTheme === 'light';
  const [hov, setHov] = useApp(null);
  const w = collapsed ? 76 : 248;
  const navBg = (active, id) => active
    ? (light ? 'var(--accent-soft)' : 'rgba(255,255,255,.10)')
    : (hov === id ? (light ? 'var(--surface-2)' : 'rgba(255,255,255,.05)') : 'transparent');
  return (
    <aside style={{
      width: w, flexShrink: 0, transition: 'width .22s cubic-bezier(.4,0,.2,1)',
      background: light ? 'var(--surface)' : 'var(--sidebar-bg)',
      borderRight: light ? '1px solid var(--border)' : 'none',
      color: light ? 'var(--text)' : 'var(--sidebar-fg)',
      display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', zIndex: 20,
    }}>
      {/* brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: collapsed ? '20px 0' : '20px 22px', justifyContent: collapsed ? 'center' : 'flex-start' }}>
        <div style={{ width: 38, height: 38, borderRadius: 11, background: 'var(--accent)', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 19, letterSpacing: '-1px', flexShrink: 0, boxShadow: '0 4px 12px rgba(31,111,84,.4)' }}>S</div>
        {!collapsed && <div><div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-.5px', lineHeight: 1 }}>SRILOK</div><div style={{ fontSize: 10.5, opacity: .6, fontWeight: 600, letterSpacing: '1.5px', marginTop: 2 }}>REAL ESTATE</div></div>}
      </div>

      {/* nav */}
      <nav style={{ flex: 1, padding: collapsed ? '8px 12px' : '8px 14px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
        {NAV_GROUPS.map(grp => (
          <React.Fragment key={grp.group}>
            {!collapsed && <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '1px', opacity: .5, padding: '12px 12px 5px' }}>{grp.group}</div>}
            {collapsed && grp.group !== 'OVERVIEW' && <div style={{ height: 1, background: light ? 'var(--border)' : 'var(--sidebar-border)', margin: '8px 6px' }} />}
            {grp.items.map(n => {
              const active = route === n.id && role === 'Admin';
              return (
                <button key={n.id + '|' + route + '|' + role} onClick={() => { setRole('Admin'); go(n.id); }} title={n.label}
                  onMouseEnter={() => setHov(n.id)} onMouseLeave={() => setHov(null)} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: collapsed ? '11px 0' : '9px 12px',
                  justifyContent: collapsed ? 'center' : 'flex-start', borderRadius: 'var(--r-sm)', border: 'none', cursor: 'pointer',
                  background: navBg(active, n.id),
                  color: active ? (light ? 'var(--accent-deep)' : '#fff') : (light ? 'var(--text-2)' : 'var(--sidebar-fg-2)'),
                  fontSize: 14, fontWeight: active ? 700 : 500, fontFamily: 'inherit', transition: 'all .14s', position: 'relative', textAlign: 'left', whiteSpace: 'nowrap', overflow: 'hidden',
                }}>
                  {active && !collapsed && <span style={{ position: 'absolute', left: -14, top: 7, bottom: 7, width: 3, borderRadius: 99, background: 'var(--accent)' }} />}
                  <Icon name={n.icon} size={19} stroke={active ? 2.3 : 2} />
                  {!collapsed && <span>{n.label}</span>}
                </button>
              );
            })}
          </React.Fragment>
        ))}

        {!collapsed && <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '1px', opacity: .5, padding: '14px 12px 5px' }}>PORTALS</div>}
        {collapsed && <div style={{ height: 1, background: light ? 'var(--border)' : 'var(--sidebar-border)', margin: '8px 6px' }} />}
        {[['Broker', 'briefcase', 'Broker Portal'], ['Agent', 'userCheck', 'Agent Portal']].map(([r, ic, lbl]) => (
          <button key={r} onClick={() => { setRole(r); go(r); }} title={lbl} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: collapsed ? '11px 0' : '9px 12px', justifyContent: collapsed ? 'center' : 'flex-start',
            borderRadius: 'var(--r-sm)', border: 'none', cursor: 'pointer',
            background: role === r ? (light ? 'var(--accent-soft)' : 'rgba(255,255,255,.10)') : 'transparent',
            color: role === r ? (light ? 'var(--accent-deep)' : '#fff') : (light ? 'var(--text-2)' : 'var(--sidebar-fg-2)'),
            fontSize: 14, fontWeight: role === r ? 700 : 500, fontFamily: 'inherit', transition: 'all .14s', textAlign: 'left', whiteSpace: 'nowrap', overflow: 'hidden',
          }}><Icon name={ic} size={19} />{!collapsed && <span>{lbl}</span>}</button>
        ))}
      </nav>

      {/* footer */}
      <div style={{ padding: collapsed ? 12 : 14, borderTop: light ? '1px solid var(--border)' : '1px solid var(--sidebar-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: collapsed ? 0 : '4px 6px', justifyContent: collapsed ? 'center' : 'flex-start' }}>
          <Avatar name="Aditya Verma" id="admin" size={36} />
          {!collapsed && <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 13, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Aditya Verma</div><div style={{ fontSize: 11, opacity: .6 }}>System Admin</div></div>}
          {!collapsed && <Icon name="logout" size={17} style={{ opacity: .55 }} />}
        </div>
      </div>
    </aside>
  );
}

function Topbar({ route, role, collapsed, setCollapsed, go, setRole }) {
  const [title, sub] = TITLES[role !== 'Admin' ? role : route] || ['', ''];
  const [menu, setMenu] = useApp(false);
  const cur = CURRENT_USER[role];
  return (
    <header style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px var(--pad)', borderBottom: '1px solid var(--border)', background: 'var(--surface)', position: 'sticky', top: 0, zIndex: 15, flexShrink: 0 }}>
      <IconBtn name="layout" onClick={() => setCollapsed(c => !c)} title="Toggle sidebar" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-.5px', lineHeight: 1.1 }}>{title}</div>
        <div style={{ fontSize: 12.5, color: 'var(--text-2)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sub}</div>
      </div>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <span style={{ position: 'absolute', left: 12, color: 'var(--text-3)' }}><Icon name="search" size={16} /></span>
        <input placeholder="Search plots, leads, bookings…" style={{ ...inputStyle, width: 280, paddingLeft: 36, background: 'var(--surface-2)' }} />
      </div>
      <IconBtn name="refresh" title="Sync ERPNext" />
      <IconBtn name="bell" badge title="Notifications" />
      <Divider v style={{ height: 28, margin: '0 2px' }} />
      {/* role switcher */}
      <div style={{ position: 'relative' }}>
        <button onClick={() => setMenu(m => !m)} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '6px 10px 6px 6px', borderRadius: 'var(--r-sm)', border: '1px solid var(--border)', background: 'var(--surface)', cursor: 'pointer', fontFamily: 'inherit' }}>
          <Avatar name={cur.name} id={cur.id} size={30} />
          <div style={{ textAlign: 'left' }}><div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.1, whiteSpace: 'nowrap' }}>{cur.name}</div><div style={{ fontSize: 10.5, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{cur.role}</div></div>
          <Icon name="chevDown" size={15} style={{ color: 'var(--text-3)' }} />
        </button>
        {menu && (
          <>
            <div onClick={() => setMenu(false)} style={{ position: 'fixed', inset: 0, zIndex: 30 }} />
            <div style={{ position: 'absolute', right: 0, top: 'calc(100% + 8px)', width: 230, background: 'var(--surface)', borderRadius: 'var(--r)', boxShadow: 'var(--sh-pop)', border: '1px solid var(--border)', padding: 6, zIndex: 31, animation: 'scaleIn .15s ease' }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--text-3)', letterSpacing: '.6px', padding: '8px 10px 4px' }}>SWITCH ROLE · DEMO</div>
              {[['Admin', 'settings', 'dashboard'], ['Broker', 'briefcase', 'Broker'], ['Agent', 'userCheck', 'Agent']].map(([r, ic, dest]) => {
                const u = CURRENT_USER[r];
                return (
                  <button key={r} onClick={() => { setRole(r); go(dest); setMenu(false); }} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '9px 10px', borderRadius: 'var(--r-sm)', border: 'none', background: role === r ? 'var(--accent-soft)' : 'transparent', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left' }}>
                    <Icon name={ic} size={17} style={{ color: role === r ? 'var(--accent-deep)' : 'var(--text-2)' }} />
                    <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600 }}>{r}</div><div style={{ fontSize: 11, color: 'var(--text-3)' }}>{u.name}</div></div>
                    {role === r && <Icon name="check" size={15} style={{ color: 'var(--accent)' }} />}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </header>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = useApp('dashboard');
  const [role, setRole] = useApp('Admin');
  const [project, setProject] = useApp('all');
  const [collapsed, setCollapsed] = useApp(false);
  const [flow, setFlow] = useApp(null); // {type, payload}

  // apply tweaks to :root
  useAppE(() => {
    const r = document.documentElement;
    const a = ACCENTS[t.accent] || ACCENTS['#1f6f54'];
    r.style.setProperty('--accent', t.accent);
    r.style.setProperty('--accent-deep', a.d);
    r.style.setProperty('--accent-soft', a.s);
    r.style.setProperty('--accent-soft-2', a.s2);
    r.style.setProperty('--font-ui', FONTS[t.font] || FONTS['Hanken Grotesk']);
    r.setAttribute('data-density', t.density === 'compact' ? 'compact' : 'comfortable');
  }, [t]);

  useAppE(() => { const b = document.getElementById('boot'); if (b) { b.style.opacity = '0'; setTimeout(() => b.remove(), 400); } }, []);

  const go = (r, params) => { setRoute(r); if (params && params.project) setProject(params.project); window.scrollTo(0, 0); };
  const openFlow = (type, payload) => setFlow({ type, payload });

  const screen = () => {
    if (role === 'Broker' || role === 'Agent') return <Portal role={role} />;
    switch (route) {
      case 'dashboard': return <DashboardScreen project="all" go={go} />;
      case 'projects': return <ProjectsScreen go={go} />;
      case 'inventory': return <InventoryScreen project={project} setProject={setProject} go={go} openFlow={openFlow} />;
      case 'leads': return <LeadsScreen />;
      case 'clients': return <ClientsScreen />;
      case 'bookings': return <BookingsScreen openFlow={openFlow} />;
      case 'payments': return <PaymentsScreen />;
      case 'commissions': return <CommissionScreen />;
      case 'reports': return <ReportsScreen />;
      case 'team': return <TeamScreen go={go} />;
      default: return <DashboardScreen project="all" go={go} />;
    }
  };

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      <Sidebar route={route} go={go} role={role} setRole={setRole} collapsed={collapsed} sidebarTheme={t.sidebar} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', minWidth: 0 }}>
        <Topbar route={route} role={role} collapsed={collapsed} setCollapsed={setCollapsed} go={go} setRole={setRole} />
        <main style={{ flex: 1, overflowY: 'auto', padding: 'var(--pad)' }}>
          <div style={{ maxWidth: 1320, margin: '0 auto' }}>{screen()}</div>
        </main>
      </div>

      {flow && flow.type === 'block' && <BlockFlow plot={flow.payload.plot} onClose={() => setFlow(null)} />}
      {flow && flow.type === 'booking' && <BookingFlow plot={flow.payload.plot} onClose={() => setFlow(null)} />}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Brand accent" />
        <TweakColor label="Accent color" value={t.accent} options={Object.keys(ACCENTS)} onChange={v => setTweak('accent', v)} />
        <TweakSection label="Typography" />
        <TweakSelect label="UI font" value={t.font} options={Object.keys(FONTS)} onChange={v => setTweak('font', v)} />
        <TweakSection label="Layout" />
        <TweakRadio label="Density" value={t.density} options={['comfortable', 'compact']} onChange={v => setTweak('density', v)} />
        <TweakRadio label="Sidebar" value={t.sidebar} options={['dark', 'light']} onChange={v => setTweak('sidebar', v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
