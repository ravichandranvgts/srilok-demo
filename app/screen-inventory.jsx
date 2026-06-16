// screen-inventory.jsx — Plot inventory grid + filters + detail drawer
const { useState: useStateI, useMemo: useMemoI } = React;

function PlotTile({ plot, onClick }) {
  const [fg, bg] = STATUS_MAP[plot.status];
  return (
    <button onClick={onClick} title={`${plot.plotNo} · ${plot.status}`} style={{
      position: 'relative', aspectRatio: '1', border: `1px solid var(${fg})`, borderRadius: 'var(--r-xs)',
      background: `var(${bg})`, color: `var(${fg})`, cursor: 'pointer', padding: 4,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1,
      transition: 'transform .12s, box-shadow .12s', fontFamily: 'inherit', overflow: 'hidden',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)'; e.currentTarget.style.boxShadow = 'var(--sh)'; e.currentTarget.style.zIndex = 5; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.zIndex = 1; }}>
      {plot.corner && <span style={{ position: 'absolute', top: 3, right: 3, width: 5, height: 5, borderRadius: 99, background: 'var(--clay)' }} />}
      <span className="num" style={{ fontSize: 12, fontWeight: 800, letterSpacing: '-.3px', whiteSpace: 'nowrap', lineHeight: 1 }}>{plot.plotNo}</span>
      <span className="num" style={{ fontSize: 9.5, opacity: .8, fontWeight: 600, whiteSpace: 'nowrap', lineHeight: 1 }}>{plot.area}</span>
    </button>
  );
}

function PlotDrawer({ plot, onClose, openFlow }) {
  if (!plot) return null;
  const proj = PROJECTS.find(p => p.id === plot.project);
  const alloc = AGENTS[(plot.plotNo.charCodeAt(0) + plot.area) % AGENTS.length];
  const rows = [
    ['Plot No', plot.plotNo], ['Project', proj.name], ['Phase', plot.phase],
    ['Area', plot.area.toLocaleString('en-IN') + ' sq.ft'], ['Facing', plot.facing + (plot.corner ? ' · Corner' : '')],
    ['Rate', '₹' + proj.ratePerSqft.toLocaleString('en-IN') + ' / sq.ft'],
  ];
  return (
    <Drawer open={!!plot} onClose={onClose} width={440}>
      <div style={{ padding: 'var(--pad)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-2)' }}>{proj.name} · {plot.phase}</div>
            <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-.6px', marginTop: 2 }}>Plot {plot.plotNo}</div>
            <div style={{ marginTop: 8 }}><Status s={plot.status} /></div>
          </div>
          <IconBtn name="x" onClick={onClose} />
        </div>

        <div style={{ background: proj.accent, borderRadius: 'var(--r-lg)', padding: 20, color: '#fff', marginBottom: 18, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: -20, top: -20, opacity: .14 }}><Icon name="pin" size={130} /></div>
          <div style={{ fontSize: 12, opacity: .85, fontWeight: 600 }}>Total Plot Value</div>
          <div className="num" style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-1px', marginTop: 2 }}>{formatINR(plot.price)}</div>
          <div className="num" style={{ fontSize: 12.5, opacity: .85, marginTop: 2 }}>{formatINR(plot.price, { full: true })}</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden', marginBottom: 18 }}>
          {rows.map(([k, v], i) => (
            <div key={k} style={{ padding: '12px 14px', borderBottom: i < rows.length - (rows.length % 2 === 0 ? 2 : 1) ? '1px solid var(--border)' : 'none', borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', fontWeight: 600 }}>{k}</div>
              <div className="num" style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '12px 14px', background: 'var(--surface-2)', borderRadius: 'var(--r)', marginBottom: 18 }}>
          <Avatar name={alloc.name} id={alloc.id} size={36} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 600 }}>Allocated to</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{alloc.name} <span style={{ color: 'var(--text-3)', fontWeight: 500 }}>· {alloc.role}</span></div>
          </div>
          <IconBtn name="phone" title="Call" />
        </div>

        {plot.status === 'Available' && (
          <div style={{ display: 'flex', gap: 10 }}>
            <Btn variant="primary" icon="lock" full onClick={() => { onClose(); openFlow('block', { plot }); }}>Block Plot</Btn>
            <Btn variant="outline" icon="users">Assign Lead</Btn>
          </div>
        )}
        {plot.status === 'Blocked' && (
          <div style={{ display: 'flex', gap: 10 }}>
            <Btn variant="primary" icon="file" full onClick={() => { onClose(); openFlow('booking', { plot }); }}>Convert to Booking</Btn>
            <Btn variant="danger" icon="x">Release</Btn>
          </div>
        )}
        {(plot.status === 'Booked' || plot.status === 'Sold') && (
          <Btn variant="outline" icon="file" full>View Booking & Documents</Btn>
        )}
      </div>
    </Drawer>
  );
}

function FilterChip({ label, active, onClick, color }) {
  return (
    <button onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 99,
      border: `1px solid ${active ? (color ? `var(${color})` : 'var(--accent)') : 'var(--border-strong)'}`,
      background: active ? (color ? color.replace(')', '-bg)') : 'var(--accent-soft)') : 'var(--surface)',
      color: active ? (color ? `var(${color})` : 'var(--accent-deep)') : 'var(--text-2)',
      fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all .14s', fontFamily: 'inherit',
    }}>
      {color && <span style={{ width: 8, height: 8, borderRadius: 3, background: `var(${color})` }} />}
      {label}
    </button>
  );
}

function InventoryScreen({ project, go, openFlow, setProject, scopeUser }) {
  const [view, setView] = useStateI('grid');
  const [statusF, setStatusF] = useStateI('all');
  const [phaseF, setPhaseF] = useStateI('all');
  const [facingF, setFacingF] = useStateI('all');
  const [q, setQ] = useStateI('');
  const [sel, setSel] = useStateI(null);

  const allowedProjects = scopeUser ? assignedProjects(scopeUser) : PROJECTS.map(p => p.id);
  const scope = project && project !== 'all'
    ? PLOTS.filter(p => p.project === project)
    : PLOTS.filter(p => allowedProjects.includes(p.project));
  const filtered = useMemoI(() => scope.filter(p =>
    (statusF === 'all' || p.status === statusF) &&
    (phaseF === 'all' || p.phase === phaseF) &&
    (facingF === 'all' || p.facing === facingF) &&
    (q === '' || p.plotNo.toLowerCase().includes(q.toLowerCase()))
  ), [scope, statusF, phaseF, facingF, q]);

  const s = scope.reduce((a, p) => { a[p.status]++; a.total++; return a; }, { Available: 0, Blocked: 0, Booked: 0, Sold: 0, total: 0 });
  const projList = PROJECTS.filter(p => allowedProjects.includes(p.id));
  const statusChips = [
    { k: 'all', label: 'All', n: s.total },
    { k: 'Available', label: 'Available', n: s.Available, c: '--st-available' },
    { k: 'Blocked', label: 'Blocked', n: s.Blocked, c: '--st-blocked' },
    { k: 'Booked', label: 'Booked', n: s.Booked, c: '--st-booked' },
    { k: 'Sold', label: 'Sold', n: s.Sold, c: '--st-sold' },
  ];

  // group filtered by phase for grid
  const byPhase = useMemoI(() => {
    const g = {};
    filtered.forEach(p => { (g[p.phase] = g[p.phase] || []).push(p); });
    return g;
  }, [filtered]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)', animation: 'fadeUp .4s ease' }}>
      {/* project selector strip */}
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 2 }}>
        <ProjPill active={project === 'all'} onClick={() => setProject('all')} name={scopeUser ? 'My Plots' : 'All Projects'} sub={`${scope.length === filtered.length || project === 'all' ? scope.length : scope.length} plots`} accent="var(--sidebar-bg)" icon="grid" />
        {projList.map(p => {
          const ps = plotStats(p.id);
          return <ProjPill key={p.id} active={project === p.id} onClick={() => setProject(p.id)} name={p.name} sub={`${ps.Available} available · ${ps.total}`} accent={p.accent} icon="building" />;
        })}
      </div>

      {/* toolbar */}
      <Card pad={false}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px var(--pad)', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flex: 1 }}>
            {statusChips.map(c => (
              <FilterChip key={c.k} label={`${c.label} ${c.n}`} active={statusF === c.k} color={c.c} onClick={() => setStatusF(c.k)} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ width: 150 }}><SelectInput value={phaseF} onChange={setPhaseF} options={[{ value: 'all', label: 'All phases' }, 'Phase 1', 'Phase 2', 'Phase 3']} /></div>
            <div style={{ width: 150 }}><SelectInput value={facingF} onChange={setFacingF} options={[{ value: 'all', label: 'All facings' }, 'East', 'West', 'North', 'South', 'North-East', 'South-East']} /></div>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' }}><Icon name="search" size={15} /></span>
              <TextInput placeholder="Plot no…" value={q} onChange={e => setQ(e.target.value)} style={{ width: 130, paddingLeft: 32 }} />
            </div>
            <Segmented size="sm" value={view} onChange={setView} options={[{ value: 'grid', label: 'Grid' }, { value: 'list', label: 'List' }]} />
          </div>
        </div>
      </Card>

      {/* results */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: -6 }}>
        <div style={{ fontSize: 13, color: 'var(--text-2)' }}>Showing <strong style={{ color: 'var(--text)' }} className="num">{filtered.length}</strong> plots</div>
        <div style={{ display: 'flex', gap: 16, fontSize: 11.5, color: 'var(--text-3)', alignItems: 'center' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 6, height: 6, borderRadius: 99, background: 'var(--clay)' }} />Corner plot</span>
        </div>
      </div>

      {view === 'grid' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)' }}>
          {Object.keys(byPhase).sort().map(phase => (
            <Card key={phase}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span style={{ fontSize: 14, fontWeight: 700 }}>{phase}</span>
                <span className="num" style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 600, background: 'var(--surface-inset)', padding: '2px 8px', borderRadius: 99 }}>{byPhase[phase].length}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(58px, 1fr))', gap: 8 }}>
                {byPhase[phase].map(p => <PlotTile key={p.id} plot={p} onClick={() => setSel(p)} />)}
              </div>
            </Card>
          ))}
          {filtered.length === 0 && <Card style={{ textAlign: 'center', padding: 48, color: 'var(--text-3)' }}>No plots match these filters.</Card>}
        </div>
      ) : (
        <Card pad={false}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
              <thead>
                <tr style={{ background: 'var(--surface-2)', borderBottom: '1px solid var(--border)' }}>
                  {['Plot', 'Project', 'Phase', 'Area', 'Facing', 'Price', 'Status', ''].map((h, i) => (
                    <th key={i} style={{ textAlign: ['Area', 'Price'].includes(h) ? 'right' : 'left', padding: '11px var(--pad)', fontSize: 11.5, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '.4px' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.slice(0, 80).map(p => (
                  <tr key={p.id} onClick={() => setSel(p)} style={{ borderBottom: '1px solid var(--border)', cursor: 'pointer' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '11px var(--pad)', fontWeight: 700 }} className="num">{p.plotNo}{p.corner && <span style={{ marginLeft: 6, fontSize: 10, color: 'var(--clay)', fontWeight: 700 }}>CORNER</span>}</td>
                    <td style={{ padding: '11px var(--pad)', color: 'var(--text-2)' }}>{projName(p.project)}</td>
                    <td style={{ padding: '11px var(--pad)', color: 'var(--text-2)' }}>{p.phase}</td>
                    <td className="num" style={{ padding: '11px var(--pad)', textAlign: 'right' }}>{p.area.toLocaleString('en-IN')}</td>
                    <td style={{ padding: '11px var(--pad)', color: 'var(--text-2)' }}>{p.facing}</td>
                    <td className="num" style={{ padding: '11px var(--pad)', textAlign: 'right', fontWeight: 700 }}>{formatINR(p.price)}</td>
                    <td style={{ padding: '11px var(--pad)' }}><Status s={p.status} size="sm" /></td>
                    <td style={{ padding: '11px var(--pad)', textAlign: 'right', color: 'var(--text-3)' }}><Icon name="chevRight" size={16} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length > 80 && <div style={{ padding: 14, textAlign: 'center', fontSize: 12.5, color: 'var(--text-3)' }}>Showing first 80 of {filtered.length}</div>}
        </Card>
      )}

      <PlotDrawer plot={sel} onClose={() => setSel(null)} openFlow={openFlow} />
    </div>
  );
}

function ProjPill({ active, onClick, name, sub, accent, icon }) {
  return (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 11, padding: '10px 16px 10px 12px', borderRadius: 'var(--r)',
      border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`, background: active ? 'var(--surface)' : 'var(--surface)',
      boxShadow: active ? 'inset 0 0 0 1px var(--accent), var(--sh-sm)' : 'var(--sh-sm)', cursor: 'pointer',
      whiteSpace: 'nowrap', transition: 'all .15s', fontFamily: 'inherit', textAlign: 'left',
    }}>
      <div style={{ width: 34, height: 34, borderRadius: 'var(--r-xs)', background: accent, color: '#fff', display: 'grid', placeItems: 'center', flexShrink: 0 }}><Icon name={icon} size={17} /></div>
      <div>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text)' }}>{name}</div>
        <div className="num" style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{sub}</div>
      </div>
    </button>
  );
}

Object.assign(window, { InventoryScreen });
