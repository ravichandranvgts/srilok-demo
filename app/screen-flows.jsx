// screen-flows.jsx — Blocking flow, Booking flow, Bookings/approvals screen
const { useState: useStateF, useEffect: useEffectF } = React;

// ---------- live countdown ----------
function useNow(active) {
  const [now, setNow] = useStateF(Date.now());
  useEffectF(() => {
    if (active === false) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [active]);
  return now;
}
function fmtCountdown(ms) {
  if (ms <= 0) return { h: '00', m: '00', s: '00', label: '00:00:00' };
  const tot = Math.floor(ms / 1000);
  const h = Math.floor(tot / 3600), m = Math.floor((tot % 3600) / 60), s = tot % 60;
  const p = n => String(n).padStart(2, '0');
  return { h: p(h), m: p(m), s: p(s), label: `${p(h)}:${p(m)}:${p(s)}`, hours: h };
}
const WINDOW = 72 * 3600 * 1000;

function Stepper({ steps, current }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, padding: '0 var(--pad)' }}>
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 26, height: 26, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 12.5, fontWeight: 700,
              background: i < current ? 'var(--accent)' : i === current ? 'var(--accent-soft)' : 'var(--surface-inset)',
              color: i < current ? '#fff' : i === current ? 'var(--accent-deep)' : 'var(--text-3)',
              border: i === current ? '1.5px solid var(--accent)' : '1.5px solid transparent', transition: 'all .2s' }}>
              {i < current ? <Icon name="check" size={14} stroke={2.6} /> : i + 1}
            </div>
            <span style={{ fontSize: 12.5, fontWeight: i === current ? 700 : 500, color: i <= current ? 'var(--text)' : 'var(--text-3)', whiteSpace: 'nowrap' }}>{s}</span>
          </div>
          {i < steps.length - 1 && <div style={{ flex: 1, height: 2, background: i < current ? 'var(--accent)' : 'var(--border)', margin: '0 12px', transition: 'background .2s' }} />}
        </React.Fragment>
      ))}
    </div>
  );
}

// ---------- BLOCKING FLOW ----------
function BlockFlow({ plot, onClose }) {
  const [step, setStep] = useStateF(0);
  const [cust, setCust] = useStateF({ name: '', phone: '', email: '' });
  const [pct, setPct] = useStateF(2);
  const [mode, setMode] = useStateF('UPI');
  const token = Math.round(plot.price * pct / 100);
  const expiry = React.useMemo(() => Date.now() + WINDOW, [step === 3]);
  const now = useNow(step === 3);
  const cd = fmtCountdown(expiry - now);

  return (
    <Modal open={true} onClose={onClose} width={600} title={`Block Plot ${plot.plotNo}`} sub={`${projName(plot.project)} · ${formatINR(plot.price)}`} icon="lock">
      {step < 3 && <div style={{ padding: '18px 0 4px' }}><Stepper steps={['Customer', 'Token Payment', 'Confirm']} current={step} /></div>}
      <div style={{ padding: 'var(--pad)' }}>
        {step === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
            <Field label="Customer name"><TextInput placeholder="Full name" value={cust.name} onChange={e => setCust({ ...cust, name: e.target.value })} /></Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Field label="Phone"><TextInput placeholder="+91…" value={cust.phone} onChange={e => setCust({ ...cust, phone: e.target.value })} /></Field>
              <Field label="Email (optional)"><TextInput placeholder="email" value={cust.email} onChange={e => setCust({ ...cust, email: e.target.value })} /></Field>
            </div>
            <div style={{ display: 'flex', gap: 10, padding: 12, background: 'var(--accent-soft)', borderRadius: 'var(--r)', fontSize: 12.5, color: 'var(--accent-deep)' }}>
              <Icon name="bolt" size={16} /> <span>Blocking reserves this plot for <strong>72 hours</strong> against a token payment. Auto-released if not booked.</span>
            </div>
          </div>
        )}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Field label="Token amount (% of plot value)">
              <div style={{ display: 'flex', gap: 8 }}>
                {[1, 1.5, 2].map(p => (
                  <button key={p} onClick={() => setPct(p)} style={{ flex: 1, padding: '12px', borderRadius: 'var(--r-sm)', cursor: 'pointer', fontFamily: 'inherit',
                    border: `1.5px solid ${pct === p ? 'var(--accent)' : 'var(--border-strong)'}`, background: pct === p ? 'var(--accent-soft)' : 'var(--surface-2)',
                    fontWeight: 700, color: pct === p ? 'var(--accent-deep)' : 'var(--text-2)' }}>{p}%</button>
                ))}
              </div>
            </Field>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, background: 'var(--sidebar-bg)', borderRadius: 'var(--r)', color: '#fff' }}>
              <div><div style={{ fontSize: 12, opacity: .8, fontWeight: 600 }}>Token Payable</div><div className="num" style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-.6px' }}>{formatINR(token)}</div></div>
              <div style={{ textAlign: 'right', fontSize: 11.5, opacity: .8 }} className="num">{formatINR(token, { full: true })}</div>
            </div>
            <Field label="Payment mode"><SelectInput value={mode} onChange={setMode} options={['UPI', 'NEFT / RTGS', 'Cheque', 'Cash']} /></Field>
          </div>
        )}
        {step === 3 && (
          <div style={{ textAlign: 'center', padding: '8px 0 4px' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--st-available-bg)', color: 'var(--st-available)', display: 'grid', placeItems: 'center', margin: '0 auto 14px', animation: 'scaleIn .3s ease' }}><Icon name="check" size={30} stroke={2.6} /></div>
            <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-.4px' }}>Plot {plot.plotNo} Blocked</div>
            <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 3, marginBottom: 20 }}>Token of {formatINR(token)} recorded · WhatsApp + email sent to {cust.name || 'customer'}</div>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
              <RadialTimer fraction={(expiry - now) / WINDOW} color={cd.hours < 12 ? 'var(--st-cancelled)' : 'var(--st-blocked)'} label={cd.label} sub="until expiry" size={150} thickness={11} />
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', fontSize: 12, color: 'var(--text-3)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="clock" size={13} />Expires {new Date(expiry).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: 'var(--pad)', borderTop: '1px solid var(--border)' }}>
        {step === 3 ? (
          <>
            <Btn variant="outline" onClick={onClose}>Done</Btn>
            <Btn variant="primary" icon="file" iconRight="chevRight" onClick={onClose}>Proceed to Booking</Btn>
          </>
        ) : (
          <>
            <Btn variant="ghost" onClick={() => step === 0 ? onClose() : setStep(step - 1)}>{step === 0 ? 'Cancel' : 'Back'}</Btn>
            <Btn variant="primary" disabled={step === 0 && !cust.name} iconRight="chevRight"
              onClick={() => setStep(step === 1 ? 3 : step + 1)}>{step === 1 ? `Collect ${formatINR(token)}` : 'Continue'}</Btn>
          </>
        )}
      </div>
    </Modal>
  );
}

// ---------- BOOKING FLOW ----------
function BookingFlow({ plot, onClose }) {
  const [step, setStep] = useStateF(0);
  const value = plot ? plot.price : 11400000;
  const [docs, setDocs] = useStateF({ 'KYC — Aadhaar': true, 'PAN Card': true, 'Agreement to Sell': false, 'Bank Sanction': false });
  const schedule = [
    { label: 'Token (paid)', pct: 2, when: 'On blocking', done: true },
    { label: 'Advance', pct: 8, when: 'On booking', done: false },
    { label: 'Installment 1', pct: 30, when: '+30 days', done: false },
    { label: 'Installment 2', pct: 30, when: '+90 days', done: false },
    { label: 'Final + Registration', pct: 30, when: 'Pre-registration', done: false },
  ];
  return (
    <Modal open={true} onClose={onClose} width={620} title={plot ? `Book Plot ${plot.plotNo}` : 'New Booking'} sub={`${plot ? projName(plot.project) : ''} · ${formatINR(value)}`} icon="file">
      {step < 3 && <div style={{ padding: '18px 0 4px' }}><Stepper steps={['Review', 'Documents', 'Schedule']} current={step} /></div>}
      <div style={{ padding: 'var(--pad)' }}>
        {step === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden' }}>
              {[['Plot', plot ? plot.plotNo : 'C-03'], ['Booking Value', formatINR(value)], ['Customer', 'Vikram Suri'], ['Broker', 'Fatima Sheikh'], ['Agent', 'Neha Bansal'], ['Cost Center', 'CC-AVANA']].map(([k, v], i, a) => (
                <div key={k} style={{ padding: '12px 14px', borderBottom: i < a.length - 2 ? '1px solid var(--border)' : 'none', borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', fontWeight: 600 }}>{k}</div>
                  <div className="num" style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, padding: 12, background: 'var(--st-blocked-bg)', borderRadius: 'var(--r)', fontSize: 12.5, color: 'var(--st-blocked)' }}>
              <Icon name="alert" size={16} /> <span>On confirmation a <strong>Sales Invoice</strong> is generated in ERPNext and a payment schedule is created.</span>
            </div>
          </div>
        )}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 12.5, color: 'var(--text-2)', marginBottom: 2 }}>Attach KYC & agreement documents before submitting.</div>
            {Object.keys(docs).map(d => (
              <button key={d} onClick={() => setDocs({ ...docs, [d]: !docs[d] })} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px', borderRadius: 'var(--r)', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
                border: `1px solid ${docs[d] ? 'var(--accent)' : 'var(--border-strong)'}`, background: docs[d] ? 'var(--accent-soft)' : 'var(--surface-2)' }}>
                <div style={{ width: 22, height: 22, borderRadius: 6, display: 'grid', placeItems: 'center', background: docs[d] ? 'var(--accent)' : 'var(--surface)', border: docs[d] ? 'none' : '1.5px solid var(--border-strong)', color: '#fff' }}>{docs[d] && <Icon name="check" size={14} stroke={3} />}</div>
                <Icon name="doc" size={17} style={{ color: 'var(--text-2)' }} />
                <span style={{ flex: 1, fontSize: 13.5, fontWeight: 600 }}>{d}</span>
                <span style={{ fontSize: 12, color: docs[d] ? 'var(--accent-deep)' : 'var(--text-3)', fontWeight: 600 }}>{docs[d] ? 'Attached' : 'Upload'}</span>
              </button>
            ))}
          </div>
        )}
        {step === 2 && (
          <div>
            <div style={{ fontSize: 12.5, color: 'var(--text-2)', marginBottom: 12 }}>Generated payment schedule · total {formatINR(value)}</div>
            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden' }}>
              {schedule.map((r, i) => (
                <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderBottom: i < schedule.length - 1 ? '1px solid var(--border)' : 'none', background: r.done ? 'var(--st-available-bg)' : 'transparent' }}>
                  <div style={{ width: 24, height: 24, borderRadius: '50%', display: 'grid', placeItems: 'center', background: r.done ? 'var(--st-available)' : 'var(--surface-inset)', color: r.done ? '#fff' : 'var(--text-3)', fontSize: 11, fontWeight: 700 }}>{r.done ? <Icon name="check" size={13} stroke={3} /> : i + 1}</div>
                  <div style={{ flex: 1 }}><div style={{ fontSize: 13.5, fontWeight: 600 }}>{r.label}</div><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{r.when} · {r.pct}%</div></div>
                  <div className="num" style={{ fontSize: 14, fontWeight: 700 }}>{formatINR(value * r.pct / 100)}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        {step === 3 && (
          <div style={{ textAlign: 'center', padding: '8px 0 4px' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--st-blocked-bg)', color: 'var(--st-blocked)', display: 'grid', placeItems: 'center', margin: '0 auto 14px', animation: 'scaleIn .3s ease' }}><Icon name="clock" size={28} /></div>
            <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-.4px' }}>Sent for Admin Approval</div>
            <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 3, maxWidth: 360, margin: '4px auto 0' }}>Booking request submitted. Once approved, the plot will be marked <strong>Booked</strong> and a Sales Invoice generated.</div>
            <div className="num" style={{ marginTop: 16, display: 'inline-flex', gap: 8, alignItems: 'center', padding: '8px 14px', borderRadius: 99, background: 'var(--surface-inset)', fontSize: 13, fontWeight: 700 }}>Booking ID · BKG-{2047}</div>
          </div>
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: 'var(--pad)', borderTop: '1px solid var(--border)' }}>
        {step === 3 ? (
          <Btn variant="primary" full onClick={onClose}>Done</Btn>
        ) : (
          <>
            <Btn variant="ghost" onClick={() => step === 0 ? onClose() : setStep(step - 1)}>{step === 0 ? 'Cancel' : 'Back'}</Btn>
            <Btn variant="primary" iconRight="chevRight" onClick={() => setStep(step + 1)}>{step === 2 ? 'Submit for Approval' : 'Continue'}</Btn>
          </>
        )}
      </div>
    </Modal>
  );
}

// ---------- active blocking card with live countdown ----------
function BlockingCard({ b }) {
  const now = useNow(b.status === 'Active');
  const cd = fmtCountdown(b.expiry - now);
  const plot = plotObj(b.plot);
  const danger = cd.hours < 12;
  return (
    <Card hover style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <RadialTimer fraction={Math.max(0, (b.expiry - now) / WINDOW)} size={84} thickness={7}
        color={b.status !== 'Active' ? 'var(--st-booked)' : danger ? 'var(--st-cancelled)' : 'var(--st-blocked)'}
        label={b.status === 'Active' ? cd.label.slice(0, 5) : '—'} sub={b.status === 'Active' ? 'h:m left' : b.status} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
          <span style={{ fontSize: 15, fontWeight: 700 }}>Plot {plot ? plot.plotNo : b.plot}</span>
          <Status s={b.status} size="sm" />
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--text-2)' }}>{b.customer} · {plot ? projName(plot.project) : ''}</div>
        <div style={{ display: 'flex', gap: 14, marginTop: 8, fontSize: 12 }}>
          <span style={{ color: 'var(--text-3)' }}>Token <strong className="num" style={{ color: 'var(--text)' }}>{formatINR(b.token)}</strong></span>
          <span style={{ color: 'var(--text-3)' }}>by <strong style={{ color: 'var(--text)' }}>{agentName(b.agent)}</strong></span>
        </div>
      </div>
      {b.status === 'Active' && <Btn variant={danger ? 'clay' : 'outline'} size="sm" icon="file">Book</Btn>}
    </Card>
  );
}

// ---------- bookings / approvals screen ----------
function BookingsScreen({ openFlow, scopeUser }) {
  const [bookings, setBookings] = useStateF(scopeUser ? bookingsForUser(scopeUser) : BOOKINGS);
  const [detail, setDetail] = useStateF(null);
  const act = (id, status) => setBookings(bs => bs.map(b => b.id === id ? { ...b, status, invoice: status === 'Confirmed' ? 'SINV-00' + (240 + bookings.length) : b.invoice } : b));
  const pending = bookings.filter(b => b.status === 'Pending Approval');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)', animation: 'fadeUp .4s ease' }}>
      {!scopeUser && <SectionTitle icon="file" title="Bookings & Blocking" sub="Live plot reservations and booking approvals"
        right={<Btn variant="primary" size="sm" icon="plus" onClick={() => openFlow('booking', {})}>New Booking</Btn>} />}

      {/* active blockings */}
      {!scopeUser && (<div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 12 }}>
          <Icon name="lock" size={16} style={{ color: 'var(--st-blocked)' }} />
          <span style={{ fontSize: 14, fontWeight: 700 }}>Active Blockings</span>
          <span className="num" style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--st-blocked)', background: 'var(--st-blocked-bg)', padding: '2px 8px', borderRadius: 99 }}>{BLOCKINGS.filter(b => b.status === 'Active').length} live</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))', gap: 'var(--gap)' }}>
          {BLOCKINGS.map(b => <BlockingCard key={b.id} b={b} />)}
        </div>
      </div>)}

      {/* pending approvals — admin only */}
      {!scopeUser && pending.length > 0 && (
        <Card style={{ borderColor: 'var(--st-blocked)', borderWidth: 1, background: 'linear-gradient(180deg, var(--st-blocked-bg), var(--surface) 60%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
            <Icon name="alert" size={17} style={{ color: 'var(--st-blocked)' }} />
            <span style={{ fontSize: 14, fontWeight: 700 }}>Awaiting Your Approval</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {pending.map(b => (
              <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px', background: 'var(--surface)', borderRadius: 'var(--r)', border: '1px solid var(--border)' }}>
                <Avatar name={b.customer} id={b.id} size={38} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{b.customer} <span style={{ color: 'var(--text-3)', fontWeight: 500, fontSize: 12.5 }}>· Plot {b.plotNo}</span></div>
                  <div style={{ fontSize: 12, color: 'var(--text-2)' }}>{projName(b.project)} · {b.date} · by {agentName(b.broker)}</div>
                </div>
                <div className="num" style={{ fontSize: 15, fontWeight: 800, color: 'var(--accent-deep)' }}>{formatINR(b.value)}</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Btn variant="danger" size="sm" icon="x" onClick={() => act(b.id, 'Cancelled')}>Reject</Btn>
                  <Btn variant="primary" size="sm" icon="check" onClick={() => act(b.id, 'Confirmed')}>Approve</Btn>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* all bookings */}
      <Card pad={false}>
        <div style={{ padding: '16px var(--pad)', fontSize: 14, fontWeight: 700 }}>{scopeUser ? 'My Bookings' : 'All Bookings'}</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
          <thead>
            <tr style={{ background: 'var(--surface-2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
              {['Booking', 'Plot', 'Customer', 'Value', 'Invoice', 'Paid', 'Status'].map((h, i) => (
                <th key={i} style={{ textAlign: ['Value', 'Paid'].includes(h) ? 'right' : 'left', padding: '11px var(--pad)', fontSize: 11.5, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '.4px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bookings.map(b => (
              <tr key={b.id} onClick={() => setDetail(b)} style={{ borderBottom: '1px solid var(--border)', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <td className="num" style={{ padding: '12px var(--pad)', fontWeight: 700 }}>{b.id}<div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>{b.date}</div></td>
                <td style={{ padding: '12px var(--pad)' }}>{b.plotNo}<div style={{ fontSize: 11, color: 'var(--text-3)' }}>{projName(b.project)}</div></td>
                <td style={{ padding: '12px var(--pad)', fontWeight: 600 }}>{b.customer}</td>
                <td className="num" style={{ padding: '12px var(--pad)', textAlign: 'right', fontWeight: 700 }}>{formatINR(b.value)}</td>
                <td className="num" style={{ padding: '12px var(--pad)', color: b.invoice === '—' ? 'var(--text-3)' : 'var(--text-2)' }}>{b.invoice}</td>
                <td style={{ padding: '12px var(--pad)', textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'flex-end' }}>
                    <div style={{ width: 50 }}><Progress value={b.paid} height={6} /></div>
                    <span className="num" style={{ fontWeight: 700, width: 36, fontSize: 12.5 }}>{Math.round(b.paid * 100)}%</span>
                  </div>
                </td>
                <td style={{ padding: '12px var(--pad)' }}><Status s={b.status} size="sm" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <BookingDetailDrawer booking={detail} onClose={() => setDetail(null)} onApprove={(id) => act(id, 'Confirmed')} />
    </div>
  );
}

Object.assign(window, { BlockFlow, BookingFlow, BookingsScreen });
