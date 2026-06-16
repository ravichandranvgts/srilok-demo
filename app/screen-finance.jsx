// screen-finance.jsx — Payments + Commission ledger
const { useState: useStateFin } = React;

function PayNowModal({ row, onClose, onPaid }) {
  const [mode, setMode] = useStateFin('UPI');
  if (!row) return null;
  return (
    <Modal open={!!row} onClose={onClose} title="Record Payment" sub={`${row.type} · ${row.customer}`} icon="wallet" width={460}>
      <div style={{ padding: 'var(--pad)', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, background: 'var(--sidebar-bg)', borderRadius: 'var(--r)', color: '#fff' }}>
          <div><div style={{ fontSize: 12, opacity: .8, fontWeight: 600 }}>Amount Due</div><div className="num" style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-.6px' }}>{formatINR(row.amount)}</div></div>
          <div style={{ fontSize: 11.5, opacity: .8 }}>{row.booking}</div>
        </div>
        <Field label="Payment mode"><SelectInput value={mode} onChange={setMode} options={['UPI', 'NEFT / RTGS', 'Cheque', 'Cash']} /></Field>
        <Field label="Reference no"><TextInput placeholder="Transaction / cheque ref" /></Field>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, padding: 'var(--pad)', borderTop: '1px solid var(--border)' }}>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn variant="primary" icon="check" onClick={() => { onPaid(row); onClose(); }}>Confirm {formatINR(row.amount)}</Btn>
      </div>
    </Modal>
  );
}

function PaymentsScreen() {
  const [upcoming, setUpcoming] = useStateFin(UPCOMING);
  const [history, setHistory] = useStateFin(PAYMENTS);
  const [pay, setPay] = useStateFin(null);
  const collected = history.filter(p => p.status === 'Cleared').reduce((a, p) => a + p.amount, 0);
  const outstanding = upcoming.reduce((a, u) => a + u.amount, 0);
  const overdue = upcoming.filter(u => u.overdue).reduce((a, u) => a + u.amount, 0);

  const onPaid = (row) => {
    setUpcoming(u => u.filter(x => x !== row));
    setHistory(h => [{ id: 'PAY-' + (5545 + h.length), booking: row.booking, customer: row.customer, type: row.type.replace(/ \d+$/, ''), amount: row.amount, date: 'just now', mode: 'UPI', ref: 'UPI/' + Math.floor(Math.random() * 9e6), status: 'Processing' }, ...h]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)', animation: 'fadeUp .4s ease' }}>
      <SectionTitle icon="card" title="Payments" sub="Collections, schedules & receipts" right={<Btn variant="outline" size="sm" icon="download">Export</Btn>} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 'var(--gap)' }}>
        <StatCard label="Collected (MTD)" value={formatINR(collected)} sub={`${history.length} payments`} icon="wallet" delta={11.4} accent="var(--st-available-bg)" />
        <StatCard label="Outstanding" value={formatINR(outstanding)} sub={`${upcoming.length} upcoming installments`} icon="clock" accent="var(--st-blocked-bg)" />
        <StatCard label="Overdue" value={formatINR(overdue)} sub={`${upcoming.filter(u => u.overdue).length} payment past due`} icon="alert" accent="var(--st-cancelled-bg)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 'var(--gap)', alignItems: 'start' }}>
        {/* upcoming */}
        <Card pad={false}>
          <div style={{ padding: '16px var(--pad)', fontSize: 14, fontWeight: 700, borderBottom: '1px solid var(--border)' }}>Upcoming & Due</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {upcoming.sort((a, b) => b.overdue - a.overdue).map((u, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px var(--pad)', borderBottom: i < upcoming.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ width: 36, height: 36, borderRadius: 'var(--r-xs)', display: 'grid', placeItems: 'center', background: u.overdue ? 'var(--st-cancelled-bg)' : 'var(--surface-inset)', color: u.overdue ? 'var(--st-cancelled)' : 'var(--text-2)' }}><Icon name={u.overdue ? 'alert' : 'calendar'} size={17} /></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600 }}>{u.customer}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{u.type} · <span style={{ color: u.overdue ? 'var(--st-cancelled)' : 'var(--text-3)', fontWeight: u.overdue ? 700 : 500 }}>{u.due}</span></div>
                </div>
                <div className="num" style={{ fontSize: 14, fontWeight: 700 }}>{formatINR(u.amount)}</div>
                <Btn variant={u.overdue ? 'clay' : 'soft'} size="sm" onClick={() => setPay(u)}>Pay</Btn>
              </div>
            ))}
            {upcoming.length === 0 && <div style={{ padding: 30, textAlign: 'center', color: 'var(--text-3)', fontSize: 13 }}>All caught up ✦ no dues</div>}
          </div>
        </Card>

        {/* history */}
        <Card pad={false}>
          <div style={{ padding: '16px var(--pad)', fontSize: 14, fontWeight: 700, borderBottom: '1px solid var(--border)' }}>Payment History</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: 'var(--surface-2)', borderBottom: '1px solid var(--border)' }}>
                {['Receipt', 'Type', 'Amount', 'Mode', 'Status'].map((h, i) => <th key={i} style={{ textAlign: h === 'Amount' ? 'right' : 'left', padding: '10px var(--pad)', fontSize: 11, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '.4px' }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {history.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '11px var(--pad)' }}><div className="num" style={{ fontWeight: 700 }}>{p.id}</div><div style={{ fontSize: 11, color: 'var(--text-3)' }}>{p.customer}</div></td>
                  <td style={{ padding: '11px var(--pad)', color: 'var(--text-2)' }}>{p.type}</td>
                  <td className="num" style={{ padding: '11px var(--pad)', textAlign: 'right', fontWeight: 700 }}>{formatINR(p.amount)}</td>
                  <td style={{ padding: '11px var(--pad)', color: 'var(--text-2)' }}>{p.mode}<div className="num" style={{ fontSize: 10.5, color: 'var(--text-3)' }}>{p.ref}</div></td>
                  <td style={{ padding: '11px var(--pad)' }}><Status s={p.status} size="sm" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
      <PayNowModal row={pay} onClose={() => setPay(null)} onPaid={onPaid} />
    </div>
  );
}

function CommissionScreen() {
  const [coms, setComs] = useStateFin(COMMISSIONS);
  const act = (id, status) => setComs(c => c.map(x => x.id === id ? { ...x, status, je: status === 'Paid' ? 'JE-' + (1210 + coms.length) : x.je } : x));
  const total = coms.reduce((a, c) => a + c.amount, 0);
  const pending = coms.filter(c => c.status === 'Pending').reduce((a, c) => a + c.amount, 0);
  const paid = coms.filter(c => c.status === 'Paid').reduce((a, c) => a + c.amount, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)', animation: 'fadeUp .4s ease' }}>
      <SectionTitle icon="percent" title="Commission Management" sub="Broker & agent payouts · journal entries" right={<Btn variant="outline" size="sm" icon="sliders">Commission Rules</Btn>} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 'var(--gap)' }}>
        <StatCard label="Total Commission" value={formatINR(total)} sub={`${coms.length} ledger entries`} icon="percent" />
        <StatCard label="Pending Approval" value={formatINR(pending)} sub={`${coms.filter(c => c.status === 'Pending').length} awaiting`} icon="clock" accent="var(--st-blocked-bg)" />
        <StatCard label="Paid Out" value={formatINR(paid)} sub="Posted to journal" icon="check" accent="var(--st-available-bg)" />
      </div>

      {/* commission rules reference */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 'var(--gap)' }}>
        {[['Broker', '2%', 'of booking value · paid on full payment', 'var(--st-booked)'], ['Agent', '0.5%', 'of booking value · paid on confirmation', 'var(--accent)'], ['Clawback', '30d', 'commission reversed if cancelled', 'var(--st-cancelled)']].map(([r, v, d, c]) => (
          <Card key={r} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 46, height: 46, borderRadius: 'var(--r)', background: c, color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 15 }} className="num">{v}</div>
            <div><div style={{ fontSize: 14, fontWeight: 700 }}>{r}</div><div style={{ fontSize: 12, color: 'var(--text-2)' }}>{d}</div></div>
          </Card>
        ))}
      </div>

      <Card pad={false}>
        <div style={{ padding: '16px var(--pad)', fontSize: 14, fontWeight: 700, borderBottom: '1px solid var(--border)' }}>Commission Ledger</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
          <thead>
            <tr style={{ background: 'var(--surface-2)', borderBottom: '1px solid var(--border)' }}>
              {['Entry', 'Party', 'Booking', 'Rate', 'Amount', 'Journal', 'Status', ''].map((h, i) => <th key={i} style={{ textAlign: ['Rate', 'Amount'].includes(h) ? 'right' : 'left', padding: '11px var(--pad)', fontSize: 11.5, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '.4px' }}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {coms.map(c => (
              <tr key={c.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td className="num" style={{ padding: '12px var(--pad)', fontWeight: 700 }}>{c.id}</td>
                <td style={{ padding: '12px var(--pad)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar name={c.party} id={c.party} size={30} />
                    <div><div style={{ fontWeight: 600 }}>{c.party}</div><div style={{ fontSize: 11, color: 'var(--text-3)' }}>{c.partyType}</div></div>
                  </div>
                </td>
                <td className="num" style={{ padding: '12px var(--pad)', color: 'var(--text-2)' }}>{c.booking}</td>
                <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', color: 'var(--text-2)' }}>{c.pct}%</td>
                <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', fontWeight: 700 }}>{formatINR(c.amount)}</td>
                <td className="num" style={{ padding: '12px var(--pad)', color: c.je === '—' ? 'var(--text-3)' : 'var(--text-2)' }}>{c.je}</td>
                <td style={{ padding: '12px var(--pad)' }}><Status s={c.status} size="sm" /></td>
                <td style={{ padding: '12px var(--pad)', textAlign: 'right' }}>
                  {c.status === 'Pending' && <Btn variant="primary" size="sm" onClick={() => act(c.id, 'Approved')}>Approve</Btn>}
                  {c.status === 'Approved' && <Btn variant="soft" size="sm" icon="wallet" onClick={() => act(c.id, 'Paid')}>Pay</Btn>}
                  {c.status === 'Paid' && <span style={{ fontSize: 12, color: 'var(--st-available)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name="check" size={14} />Settled</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

Object.assign(window, { PaymentsScreen, CommissionScreen });
