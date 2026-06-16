// screen-booking-detail.jsx — booking detail drawer + receipt / acknowledgement
const { useState: useStateBd } = React;

function ReceiptModal({ data, onClose }) {
  if (!data) return null;
  const { booking, row } = data;
  const proj = PROJECTS.find(p => p.id === booking.project);
  return (
    <Modal open={!!data} onClose={onClose} width={460} title="Payment Receipt" sub="Acknowledgement of payment received" icon="receipt">
      <div style={{ padding: 'var(--pad)' }}>
        <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden' }}>
          {/* receipt head */}
          <div style={{ background: 'var(--sidebar-bg)', color: '#fff', padding: '18px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--accent)', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 17 }}>S</div>
              <div><div style={{ fontWeight: 800, letterSpacing: '-.3px' }}>SRILOK</div><div style={{ fontSize: 10, opacity: .7, letterSpacing: '1px' }}>REAL ESTATE</div></div>
            </div>
            <div style={{ textAlign: 'right' }}><div className="num" style={{ fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap' }}>{row.receipt}</div><div style={{ fontSize: 10.5, opacity: .7, whiteSpace: 'nowrap' }}>{row.date}</div></div>
          </div>
          {/* amount */}
          <div style={{ padding: '20px', textAlign: 'center', borderBottom: '1px dashed var(--border)' }}>
            <div style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 600 }}>Amount Received</div>
            <div className="num" style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-1px', color: 'var(--accent-deep)' }}>{formatINR(row.amount, { full: true })}</div>
            <div style={{ marginTop: 6 }}><Status s="Cleared" /></div>
          </div>
          {/* details */}
          <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[['Received from', booking.customer], ['Towards', row.label], ['Project · Plot', `${proj.name} · ${booking.plotNo}`], ['Booking Ref', booking.id], ['Payment Mode', row.mode], ['Transaction Ref', row.ref]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, fontSize: 12.5 }}>
                <span style={{ color: 'var(--text-3)', whiteSpace: 'nowrap', flexShrink: 0 }}>{k}</span>
                <span className="num" style={{ fontWeight: 600, textAlign: 'right' }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ padding: '12px 20px', background: 'var(--surface-2)', borderTop: '1px solid var(--border)', fontSize: 11, color: 'var(--text-3)', textAlign: 'center' }}>
            Computer-generated receipt · posted to ERPNext as Payment Entry
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, padding: 'var(--pad)', borderTop: '1px solid var(--border)' }}>
        <Btn variant="ghost" onClick={onClose}>Close</Btn>
        <Btn variant="outline" icon="download">Download PDF</Btn>
        <Btn variant="primary" icon="msg">Send to Customer</Btn>
      </div>
    </Modal>
  );
}

function BookingDetailDrawer({ booking, onClose, onApprove }) {
  const [receipt, setReceipt] = useStateBd(null);
  if (!booking) return null;
  const proj = PROJECTS.find(p => p.id === booking.project);
  const led = paymentLedger(booking);
  const broker = agentObj(booking.broker), agent = agentObj(booking.agent);
  const info = [
    ['Project', proj.name], ['Plot', booking.plotNo],
    ['Booking Date', booking.date], ['Booking Value', formatINR(booking.value)],
    ['Sales Invoice', booking.invoice], ['Cost Center', proj.costCenter],
  ];

  return (
    <Drawer open={!!booking} onClose={onClose} width={540}>
      <div style={{ padding: 'var(--pad)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <div className="num" style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-3)' }}>{booking.id}</div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-.5px', whiteSpace: 'nowrap' }}>{booking.customer}</div>
            <div style={{ marginTop: 7 }}><Status s={booking.status} /></div>
          </div>
          <IconBtn name="x" onClick={onClose} />
        </div>

        {booking.status === 'Pending Approval' && (
          <div style={{ display: 'flex', gap: 10, padding: 12, background: 'var(--st-blocked-bg)', borderRadius: 'var(--r)', marginBottom: 16, alignItems: 'center' }}>
            <Icon name="alert" size={18} style={{ color: 'var(--st-blocked)' }} />
            <span style={{ flex: 1, fontSize: 12.5, color: 'var(--st-blocked)', fontWeight: 600 }}>Awaiting admin approval</span>
            <Btn variant="primary" size="sm" icon="check" onClick={() => { onApprove && onApprove(booking.id); onClose(); }}>Approve</Btn>
          </div>
        )}

        {/* payment summary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 16 }}>
          {[['Total Value', led.total, 'var(--text)'], ['Paid', led.paidAmt, 'var(--st-available)'], ['Outstanding', led.outstanding, 'var(--st-cancelled)']].map(([k, v, c]) => (
            <div key={k} style={{ padding: 14, background: 'var(--surface-2)', borderRadius: 'var(--r)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{k}</div>
              <div className="num" style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-.5px', color: c, marginTop: 2 }}>{formatINR(v)}</div>
            </div>
          ))}
        </div>
        <div style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--text-3)', marginBottom: 5 }}><span>Payment progress</span><span className="num" style={{ fontWeight: 700, color: 'var(--text-2)' }}>{Math.round(booking.paid * 100)}% collected</span></div>
          <Progress value={booking.paid} height={9} />
        </div>

        {/* booking info grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden', marginBottom: 16 }}>
          {info.map(([k, v], i) => (
            <div key={k} style={{ padding: '11px 14px', borderBottom: i < info.length - 2 ? '1px solid var(--border)' : 'none', borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{k}</div>
              <div className="num" style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>

        {/* broker / agent */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
          {[['Broker', broker], ['Agent', agent]].map(([role, p]) => p && (
            <div key={role} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--border)' }}>
              <Avatar name={p.name} id={p.id} size={30} />
              <div style={{ minWidth: 0 }}><div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{role}</div><div style={{ fontSize: 12.5, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div></div>
            </div>
          ))}
        </div>

        {/* payment ledger */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 11 }}>
          <div style={{ fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 7 }}><Icon name="wallet" size={15} />Payment History & Schedule</div>
          <Btn variant="soft" size="sm" icon="plus">Record</Btn>
        </div>
        <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden' }}>
          {led.rows.map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderBottom: i < led.rows.length - 1 ? '1px solid var(--border)' : 'none', background: r.paid ? 'var(--st-available-bg)' : r.due ? 'var(--st-blocked-bg)' : 'transparent' }}>
              <div style={{ width: 26, height: 26, borderRadius: '50%', display: 'grid', placeItems: 'center', background: r.paid ? 'var(--st-available)' : 'var(--surface-inset)', color: r.paid ? '#fff' : 'var(--text-3)', fontSize: 11, fontWeight: 700 }}>{r.paid ? <Icon name="check" size={13} stroke={3} /> : i + 1}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{r.label} <span style={{ color: 'var(--text-3)', fontWeight: 500, fontSize: 11.5 }}>· {r.pct}%</span></div>
                <div className="num" style={{ fontSize: 11, color: 'var(--text-3)' }}>{r.paid ? `${r.mode} · ${r.ref} · ${r.date}` : r.date}</div>
              </div>
              <div className="num" style={{ fontSize: 13.5, fontWeight: 700 }}>{formatINR(r.amount)}</div>
              {r.paid ? <button onClick={() => setReceipt({ booking, row: r })} title="View receipt" style={{ border: 'none', background: 'transparent', color: 'var(--accent)', cursor: 'pointer', display: 'grid', placeItems: 'center' }}><Icon name="receipt" size={17} /></button>
                : r.due ? <Btn variant="clay" size="sm">Pay</Btn>
                : <span style={{ width: 17 }} />}
            </div>
          ))}
        </div>
      </div>

      <ReceiptModal data={receipt} onClose={() => setReceipt(null)} />
    </Drawer>
  );
}

Object.assign(window, { BookingDetailDrawer, ReceiptModal });
