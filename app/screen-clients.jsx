// screen-clients.jsx — Client Management: list + detail w/ comms, visits, bookings
const { useState: useStateCl } = React;

const CL_STATUS_FLOW = ['Enquiry', 'Following-up', 'Visited', 'Booked', 'Purchased'];
const COMM_ICON = { call: 'phone', msg: 'msg', visit: 'pin', note: 'edit', pay: 'wallet', doc: 'doc', email: 'mail' };

function ClientDrawer({ client, onClose }) {
  if (!client) return null;
  const broker = agentObj(client.broker), agent = agentObj(client.agent);
  const stIdx = CL_STATUS_FLOW.indexOf(client.status);
  return (
    <Drawer open={!!client} onClose={onClose} width={500}>
      <div style={{ padding: 'var(--pad)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div style={{ display: 'flex', gap: 13, alignItems: 'center' }}>
            <Avatar name={client.name} id={client.id} size={50} />
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-.4px' }}>{client.name}</div>
              <div className="num" style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{client.id} · client since {client.since}</div>
            </div>
          </div>
          <IconBtn name="x" onClick={onClose} />
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
          <Btn variant="primary" size="sm" icon="phone" full>Call</Btn>
          <Btn variant="soft" size="sm" icon="msg" full>WhatsApp</Btn>
          <Btn variant="outline" size="sm" icon="mail" full>Email</Btn>
        </div>

        {/* status progress */}
        <div style={{ padding: 16, background: 'var(--surface-2)', borderRadius: 'var(--r)', marginBottom: 16, border: '1px solid var(--border)' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-2)', marginBottom: 12 }}>Customer Journey</div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {CL_STATUS_FLOW.map((st, i) => (
              <React.Fragment key={st}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, flexShrink: 0 }}>
                  <div style={{ width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center', background: i <= stIdx ? 'var(--accent)' : 'var(--surface-inset)', color: '#fff' }}>{i <= stIdx && <Icon name="check" size={12} stroke={3} />}</div>
                  <span style={{ fontSize: 9.5, fontWeight: 600, color: i <= stIdx ? 'var(--text)' : 'var(--text-3)', whiteSpace: 'nowrap' }}>{st}</span>
                </div>
                {i < CL_STATUS_FLOW.length - 1 && <div style={{ flex: 1, height: 2, background: i < stIdx ? 'var(--accent)' : 'var(--border)', margin: '0 2px', marginBottom: 16 }} />}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* details grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden', marginBottom: 16 }}>
          {[['Project', projName(client.project)], ['Deal Value', formatINR(client.value)], ['Phone', client.phone], ['Plots', client.plots.length ? client.plots.join(', ') : '—'], ['Visits', client.visits], ['Last Contact', client.lastContact]].map(([k, v], i, a) => (
            <div key={k} style={{ padding: '11px 14px', borderBottom: i < a.length - 2 ? '1px solid var(--border)' : 'none', borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{k}</div>
              <div className="num" style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>

        {/* relationship */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
          {[['Broker', broker], ['Agent', agent]].map(([role, p]) => p && (
            <div key={role} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--border)' }}>
              <Avatar name={p.name} id={p.id} size={30} />
              <div style={{ minWidth: 0 }}><div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{role}</div><div style={{ fontSize: 12.5, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div></div>
            </div>
          ))}
        </div>

        {/* communication history */}
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 7 }}><Icon name="msg" size={15} />Communication & Follow-ups</div>
        <div style={{ position: 'relative' }}>
          {client.comms.map((c, i, arr) => (
            <div key={i} style={{ display: 'flex', gap: 13, position: 'relative', paddingBottom: i < arr.length - 1 ? 18 : 0 }}>
              {i < arr.length - 1 && <div style={{ position: 'absolute', left: 14, top: 30, bottom: 0, width: 2, background: 'var(--border)' }} />}
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: i === 0 ? 'var(--accent)' : 'var(--surface-inset)', color: i === 0 ? '#fff' : 'var(--text-2)', display: 'grid', placeItems: 'center', flexShrink: 0, zIndex: 1 }}><Icon name={COMM_ICON[c.kind] || 'edit'} size={14} /></div>
              <div style={{ paddingTop: 4 }}><div style={{ fontSize: 13, fontWeight: i === 0 ? 600 : 500, lineHeight: 1.4 }}>{c.text}</div><div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{c.when}</div></div>
            </div>
          ))}
        </div>
      </div>
    </Drawer>
  );
}

function ClientsScreen({ scopeUser }) {
  const [statusF, setStatusF] = useStateCl('all');
  const [q, setQ] = useStateCl('');
  const [sel, setSel] = useStateCl(null);

  const base = clientsForUser(scopeUser);
  const filtered = base.filter(c =>
    (statusF === 'all' || c.status === statusF) &&
    (q === '' || c.name.toLowerCase().includes(q.toLowerCase()) || c.phone.includes(q))
  );
  const counts = CL_STATUS_FLOW.reduce((a, s) => { a[s] = base.filter(c => c.status === s).length; return a; }, {});
  const totalValue = base.reduce((a, c) => a + c.value, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)', animation: 'fadeUp .4s ease' }}>
      <SectionTitle icon="userCheck" title={scopeUser ? 'My Clients' : 'Client Management'} sub={scopeUser ? 'Clients linked to you' : 'Customer records · enquiries · visits · bookings'}
        right={!scopeUser && <Btn variant="primary" size="sm" icon="plus">Add Client</Btn>} />

      {/* summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--gap)' }}>
        <StatCard label="Total Clients" value={base.length} sub="Active relationships" icon="users" />
        <StatCard label="Pipeline Value" value={formatINR(totalValue)} sub="Across all clients" icon="trend" accent="var(--accent-soft)" />
        <StatCard label="Booked / Purchased" value={counts['Booked'] + counts['Purchased']} sub="Converted customers" icon="check" accent="var(--st-available-bg)" />
        <StatCard label="In Pipeline" value={counts['Enquiry'] + counts['Following-up'] + counts['Visited']} sub="Enquiry to visit stage" icon="clock" accent="var(--st-blocked-bg)" />
      </div>

      {/* toolbar */}
      <Card pad={false}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px var(--pad)', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flex: 1 }}>
            <FilterChip label={`All ${base.length}`} active={statusF === 'all'} onClick={() => setStatusF('all')} />
            {CL_STATUS_FLOW.map(s => {
              const cc = { Enquiry: '--st-booked', 'Following-up': '--st-blocked', Visited: '--clay', Booked: '--st-available', Purchased: '--st-sold' }[s];
              return <FilterChip key={s} label={`${s} ${counts[s]}`} active={statusF === s} color={cc} onClick={() => setStatusF(s)} />;
            })}
          </div>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' }}><Icon name="search" size={15} /></span>
            <TextInput placeholder="Name or phone…" value={q} onChange={e => setQ(e.target.value)} style={{ width: 180, paddingLeft: 32 }} />
          </div>
        </div>
      </Card>

      {/* table */}
      <Card pad={false}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
          <thead>
            <tr style={{ background: 'var(--surface-2)', borderBottom: '1px solid var(--border)' }}>
              {['Client', 'Project', 'Plots', 'Deal Value', 'Broker / Agent', 'Last Contact', 'Status', ''].map((h, i) => (
                <th key={i} style={{ textAlign: h === 'Deal Value' ? 'right' : 'left', padding: '11px var(--pad)', fontSize: 11.5, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '.4px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id} onClick={() => setSel(c)} style={{ borderBottom: '1px solid var(--border)', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <td style={{ padding: '11px var(--pad)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                    <Avatar name={c.name} id={c.id} size={32} />
                    <div><div style={{ fontWeight: 700 }}>{c.name}</div><div className="num" style={{ fontSize: 11, color: 'var(--text-3)' }}>{c.phone}</div></div>
                  </div>
                </td>
                <td style={{ padding: '11px var(--pad)', color: 'var(--text-2)' }}>{projName(c.project)}</td>
                <td className="num" style={{ padding: '11px var(--pad)', color: 'var(--text-2)' }}>{c.plots.length ? c.plots.join(', ') : '—'}</td>
                <td className="num" style={{ padding: '11px var(--pad)', textAlign: 'right', fontWeight: 700 }}>{formatINR(c.value)}</td>
                <td style={{ padding: '11px var(--pad)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: -4 }}>
                    <Avatar name={agentName(c.broker)} id={c.broker} size={26} />
                    <span style={{ fontSize: 12, color: 'var(--text-2)', marginLeft: 8 }}>{agentName(c.broker).split(' ')[0]} · {agentName(c.agent).split(' ')[0]}</span>
                  </div>
                </td>
                <td style={{ padding: '11px var(--pad)', color: 'var(--text-2)' }}>{c.lastContact}</td>
                <td style={{ padding: '11px var(--pad)' }}><Status s={c.status} size="sm" /></td>
                <td style={{ padding: '11px var(--pad)', color: 'var(--text-3)' }}><Icon name="chevRight" size={16} /></td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={8} style={{ padding: 40, textAlign: 'center', color: 'var(--text-3)' }}>No clients match.</td></tr>}
          </tbody>
        </table>
      </Card>

      <ClientDrawer client={sel} onClose={() => setSel(null)} />
    </div>
  );
}

Object.assign(window, { ClientsScreen, ClientDrawer });
