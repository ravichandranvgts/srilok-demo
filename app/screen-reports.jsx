// screen-reports.jsx — Reports hub: 8 named reports + audit trail
const { useState: useStateR } = React;

function BarGroup({ data, height = 200 }) {
  const max = Math.max(...data.flatMap(d => [d.a, d.b])) * 1.15;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20, height, padding: '0 4px' }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%', justifyContent: 'flex-end' }}>
          <div style={{ display: 'flex', gap: 5, alignItems: 'flex-end', width: '100%', justifyContent: 'center', flex: 1 }}>
            <div title={`Achieved ₹${d.a}Cr`} style={{ width: 22, height: (d.a / max) * 100 + '%', background: 'var(--accent)', borderRadius: '5px 5px 0 0' }} />
            <div title={`Target ₹${d.b}Cr`} style={{ width: 22, height: (d.b / max) * 100 + '%', background: 'var(--surface-inset)', border: '1px solid var(--border-strong)', borderRadius: '5px 5px 0 0' }} />
          </div>
          <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-2)', textAlign: 'center', lineHeight: 1.2 }}>{d.label}</span>
        </div>
      ))}
    </div>
  );
}

const REPORTS = [
  { id: 'sales', label: 'Project-wise Sales', icon: 'building', cat: 'SALES' },
  { id: 'avail', label: 'Plot Availability', icon: 'grid', cat: 'SALES' },
  { id: 'bookings', label: 'Booking Report', icon: 'file', cat: 'SALES' },
  { id: 'collection', label: 'Payment Collection', icon: 'wallet', cat: 'FINANCE' },
  { id: 'outstanding', label: 'Outstanding Balance', icon: 'alert', cat: 'FINANCE' },
  { id: 'brokercom', label: 'Broker Commission', icon: 'briefcase', cat: 'FINANCE' },
  { id: 'agentcom', label: 'Agent Commission', icon: 'percent', cat: 'FINANCE' },
  { id: 'followup', label: 'Customer Follow-up', icon: 'msg', cat: 'CRM' },
  { id: 'audit', label: 'Audit Trail', icon: 'clock', cat: 'CRM' },
];

const th = (h, right) => ({ textAlign: right ? 'right' : 'left', padding: '11px var(--pad)', fontSize: 11.5, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '.4px' });
const headRow = { background: 'var(--surface-2)', borderBottom: '1px solid var(--border)' };

function Table({ cols, children }) {
  return (
    <Card pad={false}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
        <thead><tr style={headRow}>{cols.map((c, i) => <th key={i} style={th(c.r)}>{c.t}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </Card>
  );
}

function ReportSales() {
  const data = PROJECTS.map(p => { const s = plotStats(p.id); return { label: p.name.split(' ')[0], a: +(s.soldValue / 1e7).toFixed(1), b: +(s.value / 1e7 * 0.85).toFixed(1), p, s }; });
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)' }}>
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div style={{ fontSize: 15, fontWeight: 700 }}>Revenue vs Target <span style={{ fontSize: 12.5, color: 'var(--text-3)', fontWeight: 500 }}>· ₹ Crore</span></div>
          <div style={{ display: 'flex', gap: 16, fontSize: 12, fontWeight: 600 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-2)' }}><span style={{ width: 12, height: 10, borderRadius: 3, background: 'var(--accent)' }} />Achieved</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-2)' }}><span style={{ width: 12, height: 10, borderRadius: 3, background: 'var(--surface-inset)', border: '1px solid var(--border-strong)' }} />Target</span>
          </div>
        </div>
        <BarGroup data={data} />
      </Card>
      <Table cols={[{ t: 'Project' }, { t: 'Cost Center' }, { t: 'Units Sold', r: 1 }, { t: 'Revenue', r: 1 }, { t: 'Inventory Value', r: 1 }, { t: 'Sell-through', r: 1 }]}>
        {data.map(({ p, s }) => { const st = Math.round(((s.Sold + s.Booked) / s.total) * 100); return (
          <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
            <td style={{ padding: '12px var(--pad)' }}><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: p.accent }} /><strong>{p.name}</strong></div></td>
            <td className="num" style={{ padding: '12px var(--pad)', color: 'var(--text-2)' }}>{p.costCenter}</td>
            <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right' }}>{s.Sold + s.Booked}</td>
            <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', fontWeight: 700 }}>{formatINR(s.soldValue)}</td>
            <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', color: 'var(--text-2)' }}>{formatINR(s.value)}</td>
            <td style={{ padding: '12px var(--pad)', textAlign: 'right' }}><div style={{ display: 'flex', alignItems: 'center', gap: 9, justifyContent: 'flex-end' }}><div style={{ width: 56 }}><Progress value={st / 100} height={6} /></div><span className="num" style={{ fontWeight: 700, width: 34 }}>{st}%</span></div></td>
          </tr>
        ); })}
      </Table>
    </div>
  );
}

function ReportAvail() {
  return (
    <Table cols={[{ t: 'Project' }, { t: 'Total', r: 1 }, { t: 'Available', r: 1 }, { t: 'Blocked', r: 1 }, { t: 'Booked', r: 1 }, { t: 'Sold', r: 1 }, { t: 'Mix' }]}>
      {PROJECTS.map(p => { const s = plotStats(p.id); const seg = [['--st-available', s.Available], ['--st-blocked', s.Blocked], ['--st-booked', s.Booked], ['--st-sold', s.Sold]]; return (
        <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
          <td style={{ padding: '12px var(--pad)', fontWeight: 700 }}>{p.name}</td>
          <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', fontWeight: 700 }}>{s.total}</td>
          <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', color: 'var(--st-available)' }}>{s.Available}</td>
          <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', color: 'var(--st-blocked)' }}>{s.Blocked}</td>
          <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', color: 'var(--st-booked)' }}>{s.Booked}</td>
          <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', color: 'var(--st-sold)' }}>{s.Sold}</td>
          <td style={{ padding: '12px var(--pad)', width: 160 }}><div style={{ display: 'flex', height: 9, borderRadius: 99, overflow: 'hidden', background: 'var(--surface-inset)' }}>{seg.map(([c, v]) => <div key={c} style={{ width: (v / s.total * 100) + '%', background: `var(${c})` }} />)}</div></td>
        </tr>
      ); })}
    </Table>
  );
}

function ReportBookings() {
  return (
    <Table cols={[{ t: 'Booking' }, { t: 'Plot' }, { t: 'Customer' }, { t: 'Value', r: 1 }, { t: 'Paid', r: 1 }, { t: 'Status' }]}>
      {BOOKINGS.map(b => (
        <tr key={b.id} style={{ borderBottom: '1px solid var(--border)' }}>
          <td className="num" style={{ padding: '12px var(--pad)', fontWeight: 700 }}>{b.id}<div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>{b.date}</div></td>
          <td style={{ padding: '12px var(--pad)' }}>{b.plotNo}<div style={{ fontSize: 11, color: 'var(--text-3)' }}>{projName(b.project)}</div></td>
          <td style={{ padding: '12px var(--pad)', fontWeight: 600 }}>{b.customer}</td>
          <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', fontWeight: 700 }}>{formatINR(b.value)}</td>
          <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', color: 'var(--text-2)' }}>{Math.round(b.paid * 100)}%</td>
          <td style={{ padding: '12px var(--pad)' }}><Status s={b.status} size="sm" /></td>
        </tr>
      ))}
    </Table>
  );
}

function ReportCollection() {
  const byMode = { UPI: 0, NEFT: 0, Cheque: 0, Cash: 0 };
  PAYMENTS.forEach(p => { const m = p.mode.includes('NEFT') ? 'NEFT' : p.mode; if (byMode[m] != null) byMode[m] += p.amount; });
  const total = Object.values(byMode).reduce((a, v) => a + v, 0) || 1;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)' }}>
      <Card>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 18 }}>Monthly Collections <span style={{ fontSize: 12.5, color: 'var(--text-3)', fontWeight: 500 }}>· ₹ Crore</span></div>
        <AreaChart data={COLLECTION_SERIES} labels={REVENUE_SERIES.map(r => r.m)} accent="var(--clay)" height={240} />
      </Card>
      <Card>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Collections by Mode</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {Object.entries(byMode).map(([m, v]) => (
            <div key={m}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}><span style={{ fontWeight: 600 }}>{m}</span><span className="num" style={{ fontWeight: 700 }}>{formatINR(v)} <span style={{ color: 'var(--text-3)', fontSize: 11.5, fontWeight: 500 }}>· {Math.round(v / total * 100)}%</span></span></div><Progress value={v / total} height={9} color="var(--clay)" /></div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function ReportOutstanding() {
  const rows = BOOKINGS.filter(b => b.paid < 1).map(b => { const l = paymentLedger(b); return { b, ...l }; }).sort((a, b) => b.outstanding - a.outstanding);
  const totalOut = rows.reduce((a, r) => a + r.outstanding, 0);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)' }}>
      <Card style={{ display: 'flex', alignItems: 'center', gap: 16, background: 'linear-gradient(180deg, var(--st-cancelled-bg), var(--surface) 70%)' }}>
        <div style={{ width: 46, height: 46, borderRadius: 'var(--r)', background: 'var(--st-cancelled)', color: '#fff', display: 'grid', placeItems: 'center' }}><Icon name="alert" size={23} /></div>
        <div><div style={{ fontSize: 12.5, color: 'var(--text-2)', fontWeight: 600 }}>Total Outstanding Across {rows.length} Bookings</div><div className="num" style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-1px', color: 'var(--st-cancelled)' }}>{formatINR(totalOut)}</div></div>
      </Card>
      <Table cols={[{ t: 'Booking' }, { t: 'Customer' }, { t: 'Total Value', r: 1 }, { t: 'Paid', r: 1 }, { t: 'Outstanding', r: 1 }, { t: 'Progress' }]}>
        {rows.map(({ b, total, paidAmt, outstanding }) => (
          <tr key={b.id} style={{ borderBottom: '1px solid var(--border)' }}>
            <td className="num" style={{ padding: '12px var(--pad)', fontWeight: 700 }}>{b.id}</td>
            <td style={{ padding: '12px var(--pad)', fontWeight: 600 }}>{b.customer}<div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>{projName(b.project)} · {b.plotNo}</div></td>
            <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right' }}>{formatINR(total)}</td>
            <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', color: 'var(--st-available)', fontWeight: 600 }}>{formatINR(paidAmt)}</td>
            <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', color: 'var(--st-cancelled)', fontWeight: 700 }}>{formatINR(outstanding)}</td>
            <td style={{ padding: '12px var(--pad)', width: 120 }}><Progress value={b.paid} height={7} /></td>
          </tr>
        ))}
      </Table>
    </div>
  );
}

function ReportCommission(roleType) {
  const list = COMMISSIONS.filter(c => c.partyType === roleType);
  const byParty = {};
  list.forEach(c => { (byParty[c.party] = byParty[c.party] || { paid: 0, pending: 0, total: 0, n: 0 }); byParty[c.party].total += c.amount; byParty[c.party].n++; if (c.status === 'Paid') byParty[c.party].paid += c.amount; else byParty[c.party].pending += c.amount; });
  return (
    <Table cols={[{ t: roleType }, { t: 'Entries', r: 1 }, { t: 'Paid', r: 1 }, { t: 'Pending', r: 1 }, { t: 'Total', r: 1 }]}>
      {Object.entries(byParty).map(([party, d]) => (
        <tr key={party} style={{ borderBottom: '1px solid var(--border)' }}>
          <td style={{ padding: '12px var(--pad)' }}><div style={{ display: 'flex', alignItems: 'center', gap: 11 }}><Avatar name={party} id={party} size={32} /><strong>{party}</strong></div></td>
          <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', color: 'var(--text-2)' }}>{d.n}</td>
          <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', color: 'var(--st-available)', fontWeight: 600 }}>{formatINR(d.paid)}</td>
          <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', color: 'var(--st-blocked)', fontWeight: 600 }}>{formatINR(d.pending)}</td>
          <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', fontWeight: 700 }}>{formatINR(d.total)}</td>
        </tr>
      ))}
      {Object.keys(byParty).length === 0 && <tr><td colSpan={5} style={{ padding: 36, textAlign: 'center', color: 'var(--text-3)' }}>No {roleType.toLowerCase()} commission entries.</td></tr>}
    </Table>
  );
}

function ReportFollowup() {
  const rows = CLIENTS.filter(c => !['Purchased'].includes(c.status));
  return (
    <Table cols={[{ t: 'Customer' }, { t: 'Project' }, { t: 'Stage' }, { t: 'Broker / Agent' }, { t: 'Last Contact' }, { t: 'Value', r: 1 }]}>
      {rows.map(c => (
        <tr key={c.id} style={{ borderBottom: '1px solid var(--border)' }}>
          <td style={{ padding: '12px var(--pad)' }}><div style={{ display: 'flex', alignItems: 'center', gap: 11 }}><Avatar name={c.name} id={c.id} size={30} /><div><strong>{c.name}</strong><div className="num" style={{ fontSize: 11, color: 'var(--text-3)' }}>{c.phone}</div></div></div></td>
          <td style={{ padding: '12px var(--pad)', color: 'var(--text-2)' }}>{projName(c.project)}</td>
          <td style={{ padding: '12px var(--pad)' }}><Status s={c.status} size="sm" /></td>
          <td style={{ padding: '12px var(--pad)', color: 'var(--text-2)' }}>{agentName(c.broker).split(' ')[0]} · {agentName(c.agent).split(' ')[0]}</td>
          <td style={{ padding: '12px var(--pad)', color: 'var(--text-2)' }}>{c.lastContact}</td>
          <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', fontWeight: 700 }}>{formatINR(c.value)}</td>
        </tr>
      ))}
    </Table>
  );
}

const AUDIT_ICON = { book: ['file', '--st-booked', '--st-booked-bg'], pay: ['wallet', '--st-available', '--st-available-bg'], block: ['lock', '--st-blocked', '--st-blocked-bg'], commission: ['percent', '--st-sold', '--st-sold-bg'], assign: ['userCheck', '--accent', '--accent-soft'], sold: ['check', '--st-available', '--st-available-bg'] };
function ReportAudit() {
  return (
    <Card pad={false}>
      <div style={{ padding: '16px var(--pad)', fontSize: 14, fontWeight: 700, borderBottom: '1px solid var(--border)' }}>Audit Trail · all major transactions</div>
      {AUDIT_TRAIL.map((a, i) => { const [ic, fg, bg] = AUDIT_ICON[a.kind] || ['edit', '--text-2', '--surface-inset']; return (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '13px var(--pad)', borderBottom: i < AUDIT_TRAIL.length - 1 ? '1px solid var(--border)' : 'none' }}>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: `var(${bg})`, color: `var(${fg})`, display: 'grid', placeItems: 'center', flexShrink: 0 }}><Icon name={ic} size={16} /></div>
          <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 13.5, fontWeight: 600 }}>{a.action}</div><div style={{ fontSize: 12, color: 'var(--text-3)' }}>{a.ref} · by {a.actor}</div></div>
          {a.amount != null && <div className="num" style={{ fontSize: 13.5, fontWeight: 700 }}>{formatINR(a.amount)}</div>}
          <span style={{ fontSize: 11.5, color: 'var(--text-3)', whiteSpace: 'nowrap', width: 80, textAlign: 'right' }}>{a.when}</span>
        </div>
      ); })}
    </Card>
  );
}

function ReportsScreen() {
  const [rep, setRep] = useStateR('sales');
  const active = REPORTS.find(r => r.id === rep);
  const cats = [...new Set(REPORTS.map(r => r.cat))];
  const render = () => {
    switch (rep) {
      case 'sales': return <ReportSales />;
      case 'avail': return <ReportAvail />;
      case 'bookings': return <ReportBookings />;
      case 'collection': return <ReportCollection />;
      case 'outstanding': return <ReportOutstanding />;
      case 'brokercom': return ReportCommission('Broker');
      case 'agentcom': return ReportCommission('Agent');
      case 'followup': return <ReportFollowup />;
      case 'audit': return <ReportAudit />;
      default: return null;
    }
  };
  return (
    <div style={{ display: 'flex', gap: 'var(--gap)', alignItems: 'flex-start', animation: 'fadeUp .4s ease' }}>
      {/* left rail */}
      <Card pad={false} style={{ width: 230, flexShrink: 0, position: 'sticky', top: 0 }}>
        <div style={{ padding: '14px 16px 8px', fontSize: 13, fontWeight: 700 }}>Report Library</div>
        {cats.map(cat => (
          <div key={cat}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-3)', letterSpacing: '.8px', padding: '8px 16px 4px' }}>{cat}</div>
            {REPORTS.filter(r => r.cat === cat).map(r => (
              <button key={r.id} onClick={() => setRep(r.id)} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '9px 16px', border: 'none', background: rep === r.id ? 'var(--accent-soft)' : 'transparent', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left', borderLeft: `2.5px solid ${rep === r.id ? 'var(--accent)' : 'transparent'}`, color: rep === r.id ? 'var(--accent-deep)' : 'var(--text-2)', fontSize: 13, fontWeight: rep === r.id ? 700 : 500 }}>
                <Icon name={r.icon} size={16} />{r.label}
              </button>
            ))}
          </div>
        ))}
      </Card>
      {/* content */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 'var(--gap)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 38, height: 38, borderRadius: 'var(--r-sm)', background: 'var(--accent-soft)', color: 'var(--accent-deep)', display: 'grid', placeItems: 'center' }}><Icon name={active.icon} size={20} /></div>
            <div><div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-.4px', whiteSpace: 'nowrap' }}>{active.label}</div><div style={{ fontSize: 12.5, color: 'var(--text-2)', whiteSpace: 'nowrap' }}>As of {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</div></div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Btn variant="outline" size="sm" icon="download">Export CSV</Btn>
            <Btn variant="soft" size="sm" icon="file">PDF</Btn>
          </div>
        </div>
        <div key={rep}>{render()}</div>
      </div>
    </div>
  );
}

Object.assign(window, { ReportsScreen });
