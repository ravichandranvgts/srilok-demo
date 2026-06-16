// screen-portal.jsx — scoped Broker / Agent workspace (separate portal)
const { useState: useStatePo } = React;

function PortalDashboard({ user }) {
  const projs = assignedProjects(user.id);
  const plots = plotsForUser(user.id);
  const clients = clientsForUser(user.id);
  const myLeads = LEADS.filter(l => l.assignedTo === user.id);
  const myComs = COMMISSIONS.filter(c => c.party === user.name);
  const earned = myComs.reduce((a, c) => a + c.amount, 0);
  const avail = plots.filter(p => p.status === 'Available').length;
  const booked = clients.filter(c => c.status === 'Booked' || c.status === 'Purchased').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 'var(--gap)' }}>
        <StatCard label="My Projects" value={projs.length} sub="Assigned to you" icon="building" />
        <StatCard label="Available Plots" value={avail} sub={`of ${plots.length} accessible`} icon="grid" accent="var(--st-available-bg)" />
        <StatCard label="My Clients" value={clients.length} sub={`${booked} booked / purchased`} icon="userCheck" accent="var(--accent-soft)" />
        <StatCard label="Commission Earned" value={formatINR(earned)} sub={`${myComs.length} entries`} icon="percent" accent="var(--st-blocked-bg)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--gap)', alignItems: 'start' }}>
        <Card pad={false}>
          <div style={{ padding: '16px var(--pad)', fontSize: 14, fontWeight: 700, borderBottom: '1px solid var(--border)' }}>My Leads & Follow-ups</div>
          {myLeads.length ? myLeads.map((l, i) => (
            <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px var(--pad)', borderBottom: i < myLeads.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <Avatar name={l.name} id={l.id} size={32} />
              <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 13.5, fontWeight: 600 }}>{l.name}</div><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{projName(l.project)} · {l.followUp}</div></div>
              <Status s={l.status} size="sm" />
            </div>
          )) : <div style={{ padding: 28, textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>No active leads</div>}
        </Card>

        <Card pad={false}>
          <div style={{ padding: '16px var(--pad)', fontSize: 14, fontWeight: 700, borderBottom: '1px solid var(--border)' }}>My Commission</div>
          {myComs.length ? myComs.map((c, i) => (
            <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px var(--pad)', borderBottom: i < myComs.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ width: 36, height: 36, borderRadius: 'var(--r-xs)', background: 'var(--accent-soft)', color: 'var(--accent-deep)', display: 'grid', placeItems: 'center' }}><Icon name="percent" size={16} /></div>
              <div style={{ flex: 1 }}><div className="num" style={{ fontSize: 13.5, fontWeight: 700 }}>{formatINR(c.amount)}</div><div className="num" style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{c.booking} · {c.pct}%</div></div>
              <Status s={c.status} size="sm" />
            </div>
          )) : <div style={{ padding: 28, textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>No commission yet</div>}
          <div style={{ padding: '14px var(--pad)', background: 'var(--surface-2)', display: 'flex', justifyContent: 'space-between', fontSize: 13.5, fontWeight: 700 }}>
            <span>Total earned</span><span className="num" style={{ color: 'var(--accent-deep)' }}>{formatINR(earned)}</span>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Portal({ role }) {
  const user = CURRENT_USER[role];
  const [tab, setTab] = useStatePo('home');
  const [project, setProject] = useStatePo('all');
  const projs = assignedProjects(user.id);

  const TABS = [
    { id: 'home', label: 'My Dashboard', icon: 'dashboard' },
    { id: 'projects', label: 'My Projects', icon: 'building' },
    { id: 'plots', label: 'My Plots', icon: 'grid' },
    { id: 'clients', label: 'My Clients', icon: 'userCheck' },
    { id: 'bookings', label: 'My Bookings', icon: 'file' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)', animation: 'fadeUp .4s ease' }}>
      {/* identity banner */}
      <Card style={{ background: 'var(--sidebar-bg)', color: '#fff', border: 'none', display: 'flex', alignItems: 'center', gap: 18, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: -10, top: -30, opacity: .08 }}><Icon name={role === 'Broker' ? 'briefcase' : 'userCheck'} size={180} /></div>
        <Avatar name={user.name} id={user.id} size={56} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12.5, opacity: .8, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 7, whiteSpace: 'nowrap' }}><Icon name="lock" size={13} />{role} Workspace · scoped access</div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-.5px' }}>{user.name}</div>
          <div style={{ fontSize: 12.5, opacity: .85 }}>{agentObj(user.id).region} · {projs.length} project{projs.length !== 1 ? 's' : ''} assigned</div>
        </div>
        <div style={{ display: 'flex', gap: 8, paddingRight: 4 }}>
          {projs.map(pid => { const p = PROJECTS.find(x => x.id === pid); return p ? <span key={pid} style={{ fontSize: 11.5, fontWeight: 600, padding: '5px 11px', borderRadius: 99, background: 'rgba(255,255,255,.12)', whiteSpace: 'nowrap' }}>{p.name}</span> : null; })}
        </div>
      </Card>

      {/* tab nav */}
      <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--border)', paddingBottom: 0, marginTop: -4 }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            display: 'flex', alignItems: 'center', gap: 8, padding: '11px 16px', border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: 'inherit',
            fontSize: 14, fontWeight: tab === t.id ? 700 : 500, color: tab === t.id ? 'var(--accent-deep)' : 'var(--text-2)',
            borderBottom: `2.5px solid ${tab === t.id ? 'var(--accent)' : 'transparent'}`, marginBottom: -1,
          }}><Icon name={t.icon} size={17} />{t.label}</button>
        ))}
      </div>

      <div key={tab}>
        {tab === 'home' && <PortalDashboard user={user} />}
        {tab === 'projects' && <ProjectsScreen scopeUser={user.id} go={() => {}} />}
        {tab === 'plots' && <InventoryScreen project={project} setProject={setProject} go={() => {}} openFlow={() => {}} scopeUser={user.id} />}
        {tab === 'clients' && <ClientsScreen scopeUser={user.id} />}
        {tab === 'bookings' && <BookingsScreen scopeUser={user.id} openFlow={() => {}} />}
      </div>
    </div>
  );
}

Object.assign(window, { Portal });
