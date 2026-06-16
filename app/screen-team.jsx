// screen-team.jsx — Broker & Agent Management + assignment activity log
const { useState: useStateT } = React;

const LOG_ICON = { assign: 'userCheck', project: 'building', plot: 'grid', update: 'edit', revoke: 'x' };
const LOG_COLOR = { assign: ['--st-available', '--st-available-bg'], project: ['--st-booked', '--st-booked-bg'], plot: ['--clay', '--clay-soft'], update: ['--st-blocked', '--st-blocked-bg'], revoke: ['--st-cancelled', '--st-cancelled-bg'] };

function OnboardModal({ open, onClose, onCreate }) {
  const [step, setStep] = useStateT(0);
  const [f, setF] = useStateT({ name: '', phone: '', email: '', role: 'Broker', region: 'Hyderabad', address: '', pan: '', aadhaar: '', bank: '', ifsc: '', commission: '2' });
  const set = (k, v) => setF(s => ({ ...s, [k]: v }));
  const reset = () => { setStep(0); setF({ name: '', phone: '', email: '', role: 'Broker', region: 'Hyderabad', address: '', pan: '', aadhaar: '', bank: '', ifsc: '', commission: '2' }); };
  const STEPS = ['Personal', 'KYC & Bank', 'Commission'];
  return (
    <Modal open={open} onClose={() => { onClose(); reset(); }} title="Onboard Broker / Agent" sub="Register a new team member with KYC details" icon="users" width={580}>
      <div style={{ padding: '18px 0 4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '0 var(--pad)' }}>
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 26, height: 26, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 12.5, fontWeight: 700, background: i < step ? 'var(--accent)' : i === step ? 'var(--accent-soft)' : 'var(--surface-inset)', color: i < step ? '#fff' : i === step ? 'var(--accent-deep)' : 'var(--text-3)', border: i === step ? '1.5px solid var(--accent)' : '1.5px solid transparent' }}>{i < step ? <Icon name="check" size={14} stroke={2.6} /> : i + 1}</div>
                <span style={{ fontSize: 12.5, fontWeight: i === step ? 700 : 500, color: i <= step ? 'var(--text)' : 'var(--text-3)', whiteSpace: 'nowrap' }}>{s}</span>
              </div>
              {i < STEPS.length - 1 && <div style={{ flex: 1, height: 2, background: i < step ? 'var(--accent)' : 'var(--border)', margin: '0 12px' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div style={{ padding: 'var(--pad)' }}>
        {step === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Field label="Role">
              <div style={{ display: 'flex', gap: 10 }}>
                {['Broker', 'Agent'].map(r => (
                  <button key={r} onClick={() => { set('role', r); set('commission', r === 'Broker' ? '2' : '0.5'); }} style={{ flex: 1, padding: 13, borderRadius: 'var(--r-sm)', cursor: 'pointer', fontFamily: 'inherit', border: `1.5px solid ${f.role === r ? 'var(--accent)' : 'var(--border-strong)'}`, background: f.role === r ? 'var(--accent-soft)' : 'var(--surface-2)', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Icon name={r === 'Broker' ? 'briefcase' : 'userCheck'} size={20} style={{ color: f.role === r ? 'var(--accent-deep)' : 'var(--text-2)' }} />
                    <div style={{ textAlign: 'left' }}><div style={{ fontSize: 14, fontWeight: 700, color: f.role === r ? 'var(--accent-deep)' : 'var(--text)' }}>{r}</div><div style={{ fontSize: 11, color: 'var(--text-3)' }}>{r === 'Broker' ? '2% commission' : '0.5% commission'}</div></div>
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Full name"><TextInput placeholder="Name" value={f.name} onChange={e => set('name', e.target.value)} /></Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Field label="Phone"><TextInput placeholder="+91…" value={f.phone} onChange={e => set('phone', e.target.value)} /></Field>
              <Field label="Email"><TextInput placeholder="email" value={f.email} onChange={e => set('email', e.target.value)} /></Field>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Field label="Region"><SelectInput value={f.region} onChange={v => set('region', v)} options={['Hyderabad', 'Bengaluru', 'Pune', 'Chennai']} /></Field>
              <Field label="Address"><TextInput placeholder="City, area" value={f.address} onChange={e => set('address', e.target.value)} /></Field>
            </div>
          </div>
        )}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Field label="PAN number"><TextInput placeholder="ABCDE1234F" value={f.pan} onChange={e => set('pan', e.target.value)} /></Field>
              <Field label="Aadhaar number"><TextInput placeholder="•••• •••• ••••" value={f.aadhaar} onChange={e => set('aadhaar', e.target.value)} /></Field>
            </div>
            <Field label="ID proof documents">
              <div style={{ display: 'flex', gap: 10 }}>
                {['PAN Card', 'Aadhaar', 'Photo'].map(d => (
                  <div key={d} style={{ flex: 1, padding: '14px 10px', borderRadius: 'var(--r-sm)', border: '1.5px dashed var(--border-strong)', background: 'var(--surface-2)', textAlign: 'center', cursor: 'pointer' }}>
                    <Icon name="download" size={18} style={{ color: 'var(--text-3)' }} />
                    <div style={{ fontSize: 11.5, fontWeight: 600, marginTop: 4, color: 'var(--text-2)' }}>{d}</div>
                  </div>
                ))}
              </div>
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
              <Field label="Bank account"><TextInput placeholder="Bank · A/C no" value={f.bank} onChange={e => set('bank', e.target.value)} /></Field>
              <Field label="IFSC"><TextInput placeholder="IFSC code" value={f.ifsc} onChange={e => set('ifsc', e.target.value)} /></Field>
            </div>
          </div>
        )}
        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
            <Field label="Commission structure (% of booking value)" hint={`Default for ${f.role}: ${f.role === 'Broker' ? '2%' : '0.5%'}. Override if negotiated.`}>
              <div style={{ display: 'flex', gap: 8 }}>
                {(f.role === 'Broker' ? ['1.5', '2', '2.5'] : ['0.5', '0.75', '1']).map(p => (
                  <button key={p} onClick={() => set('commission', p)} style={{ flex: 1, padding: 12, borderRadius: 'var(--r-sm)', cursor: 'pointer', fontFamily: 'inherit', border: `1.5px solid ${f.commission === p ? 'var(--accent)' : 'var(--border-strong)'}`, background: f.commission === p ? 'var(--accent-soft)' : 'var(--surface-2)', fontWeight: 700, color: f.commission === p ? 'var(--accent-deep)' : 'var(--text-2)' }}>{p}%</button>
                ))}
              </div>
            </Field>
            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              {[['Name', f.name || '—'], ['Role', f.role], ['Region', f.region], ['PAN', f.pan || '—'], ['Bank', f.bank || '—'], ['Commission', f.commission + '%']].map(([k, v], i, a) => (
                <div key={k} style={{ padding: '11px 14px', borderBottom: i < a.length - 2 ? '1px solid var(--border)' : 'none', borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{k}</div><div className="num" style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, padding: 12, background: 'var(--st-blocked-bg)', borderRadius: 'var(--r)', fontSize: 12.5, color: 'var(--st-blocked)' }}>
              <Icon name="clock" size={16} /><span>Registration will be submitted as <strong>Pending Approval</strong>. Admin must approve before access is granted.</span>
            </div>
          </div>
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: 'var(--pad)', borderTop: '1px solid var(--border)' }}>
        <Btn variant="ghost" onClick={() => step === 0 ? (onClose(), reset()) : setStep(step - 1)}>{step === 0 ? 'Cancel' : 'Back'}</Btn>
        <Btn variant="primary" disabled={step === 0 && !f.name} iconRight={step < 2 ? 'chevRight' : null} icon={step === 2 ? 'check' : null}
          onClick={() => { if (step < 2) setStep(step + 1); else { onCreate(f); onClose(); reset(); } }}>{step === 2 ? 'Submit for Approval' : 'Continue'}</Btn>
      </div>
    </Modal>
  );
}

function MemberDrawer({ member, onClose, go, onToggleStatus }) {
  if (!member) return null;
  const projs = assignedProjects(member.id);
  const clients = clientsForUser(member.id);
  const plots = plotsForUser(member.id);
  const k = kyc(member.id);
  const active = member.status !== 'Inactive';
  return (
    <Drawer open={!!member} onClose={onClose} width={480}>
      <div style={{ padding: 'var(--pad)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
          <div style={{ display: 'flex', gap: 13, alignItems: 'center' }}>
            <Avatar name={member.name} id={member.id} size={52} />
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-.4px' }}>{member.name}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{member.role} · {member.region} · ★ {member.rating}</div>
            </div>
          </div>
          <IconBtn name="x" onClick={onClose} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, padding: '4px 11px', borderRadius: 99, background: active ? 'var(--st-available-bg)' : 'var(--st-cancelled-bg)', color: active ? 'var(--st-available)' : 'var(--st-cancelled)' }}><span style={{ width: 7, height: 7, borderRadius: 99, background: active ? 'var(--st-available)' : 'var(--st-cancelled)' }} />{active ? 'Active' : 'Inactive'}</span>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Joined {k.joined}</span>
          <Btn variant={active ? 'danger' : 'soft'} size="sm" style={{ marginLeft: 'auto' }} onClick={() => onToggleStatus(member.id)}>{active ? 'Deactivate' : 'Activate'}</Btn>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 18 }}>
          {[['Deals', member.deals], ['Value', formatINR(member.value)], ['Clients', clients.length]].map(([k2, v]) => (
            <div key={k2} style={{ padding: 14, background: 'var(--surface-2)', borderRadius: 'var(--r)', border: '1px solid var(--border)', textAlign: 'center' }}>
              <div className="num" style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-.5px' }}>{v}</div>
              <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600, marginTop: 2 }}>{k2}</div>
            </div>
          ))}
        </div>

        {/* KYC & bank */}
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 11, display: 'flex', alignItems: 'center', gap: 7 }}><Icon name="lock" size={15} />KYC &amp; Bank Details</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden', marginBottom: 18 }}>
          {[['PAN', k.pan], ['Aadhaar', k.aadhaar], ['Bank A/C', k.bank], ['IFSC', k.ifsc], ['Commission', k.commission + '%'], ['Address', k.address]].map(([kk, v], i, a) => (
            <div key={kk} style={{ padding: '11px 14px', borderBottom: i < a.length - 2 ? '1px solid var(--border)' : 'none', borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none', gridColumn: kk === 'Address' ? '1 / -1' : 'auto' }}>
              <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{kk}</div><div className="num" style={{ fontSize: 12.5, fontWeight: 600, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 11, display: 'flex', alignItems: 'center', gap: 7 }}><Icon name="building" size={15} />Assigned Projects ({projs.length})</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
          {projs.map(pid => {
            const p = PROJECTS.find(x => x.id === pid); if (!p) return null;
            const s = plotStats(pid);
            return (
              <div key={pid} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--border)' }}>
                <div style={{ width: 30, height: 30, borderRadius: 'var(--r-xs)', background: p.accent, color: '#fff', display: 'grid', placeItems: 'center' }}><Icon name="building" size={15} /></div>
                <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div><div className="num" style={{ fontSize: 11, color: 'var(--text-3)' }}>{s.Available} available · {s.total} plots</div></div>
              </div>
            );
          })}
          {projs.length === 0 && <div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>No projects assigned.</div>}
        </div>

        <div style={{ padding: '12px 14px', background: 'var(--accent-soft)', borderRadius: 'var(--r)', fontSize: 12.5, color: 'var(--accent-deep)', display: 'flex', gap: 10 }}>
          <Icon name="lock" size={16} /><span>Access scoped to <strong>{projs.length} project{projs.length !== 1 ? 's' : ''}</strong>, <strong>{plots.length} plots</strong> and <strong>{clients.length} clients</strong>.</span>
        </div>
      </div>
    </Drawer>
  );
}

function TeamScreen({ go }) {
  const [tab, setTab] = useStateT('all');
  const [members, setMembers] = useStateT(AGENTS);
  const [pending, setPending] = useStateT(PENDING_REG);
  const [sel, setSel] = useStateT(null);
  const [onboard, setOnboard] = useStateT(false);
  const [, forceLog] = useStateT(0);

  const shown = tab === 'all' ? members : members.filter(m => m.role === (tab === 'brokers' ? 'Broker' : 'Agent'));
  const onCreate = (f) => {
    const id = 'REG-' + (33 + pending.length);
    setPending([{ id, name: f.name, role: f.role, phone: f.phone, email: f.email, region: f.region, address: f.address, pan: f.pan, bank: f.bank, applied: 'just now', docs: 'PAN, Aadhaar, Bank Proof' }, ...pending]);
  };
  const approve = (reg) => {
    const id = (reg.role === 'Broker' ? 'BRK-' : 'AGT-') + String(members.length + 12).padStart(2, '0');
    setMembers([...members, { ...reg, id, initials: reg.name.split(' ').map(w => w[0]).slice(0, 2).join(''), deals: 0, value: 0, rating: 0, status: 'Active' }]);
    setPending(pending.filter(p => p.id !== reg.id));
    ASSIGN_LOG.unshift({ kind: 'assign', actor: 'Aditya Verma', text: 'approved registration', target: `${reg.name} · ${reg.role}`, when: 'just now' });
    forceLog(n => n + 1);
  };
  const reject = (reg) => setPending(pending.filter(p => p.id !== reg.id));
  const toggleStatus = (id) => { setMembers(ms => ms.map(m => m.id === id ? { ...m, status: m.status === 'Inactive' ? 'Active' : 'Inactive' } : m)); setSel(s => s ? { ...s, status: s.status === 'Inactive' ? 'Active' : 'Inactive' } : s); };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)', animation: 'fadeUp .4s ease' }}>
      <SectionTitle icon="users" title="Broker & Agent Management" sub="Onboard, approve, assign and control access"
        right={<div style={{ display: 'flex', gap: 10 }}>
          <Segmented size="sm" value={tab} onChange={setTab} options={[{ value: 'all', label: 'All' }, { value: 'brokers', label: 'Brokers' }, { value: 'agents', label: 'Agents' }]} />
          <Btn variant="primary" size="sm" icon="plus" onClick={() => setOnboard(true)}>Onboard</Btn>
        </div>} />

      {/* pending approvals */}
      {pending.length > 0 && (
        <Card style={{ borderColor: 'var(--st-blocked)', background: 'linear-gradient(180deg, var(--st-blocked-bg), var(--surface) 60%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
            <Icon name="alert" size={17} style={{ color: 'var(--st-blocked)' }} />
            <span style={{ fontSize: 14, fontWeight: 700 }}>Pending Registrations</span>
            <span className="num" style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--st-blocked)', background: 'var(--surface)', padding: '2px 8px', borderRadius: 99 }}>{pending.length} awaiting approval</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {pending.map(r => (
              <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '12px 14px', background: 'var(--surface)', borderRadius: 'var(--r)', border: '1px solid var(--border)' }}>
                <Avatar name={r.name} id={r.id} size={38} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{r.name} <span style={{ fontSize: 11, fontWeight: 700, padding: '1px 8px', borderRadius: 99, background: r.role === 'Broker' ? 'var(--st-booked-bg)' : 'var(--accent-soft)', color: r.role === 'Broker' ? 'var(--st-booked)' : 'var(--accent-deep)', marginLeft: 4 }}>{r.role}</span></div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-2)' }}>{r.region} · {r.phone} · {r.docs}</div>
                </div>
                <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{r.applied}</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Btn variant="danger" size="sm" icon="x" onClick={() => reject(r)}>Reject</Btn>
                  <Btn variant="primary" size="sm" icon="check" onClick={() => approve(r)}>Approve</Btn>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 'var(--gap)', alignItems: 'start' }}>
        {/* member grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px,1fr))', gap: 'var(--gap)' }}>
          {shown.map(m => {
            const projs = assignedProjects(m.id);
            const clients = clientsForUser(m.id);
            const active = m.status !== 'Inactive';
            return (
              <Card key={m.id} hover onClick={() => setSel(m)} style={{ display: 'flex', flexDirection: 'column', gap: 13, cursor: 'pointer', opacity: active ? 1 : 0.62 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                  <div style={{ position: 'relative' }}>
                    <Avatar name={m.name} id={m.id} size={44} />
                    <span style={{ position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: 99, background: active ? 'var(--st-available)' : 'var(--text-3)', border: '2px solid var(--surface)' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 700 }}>{m.name}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{m.region}</div>
                  </div>
                  <span style={{ fontSize: 10.5, fontWeight: 700, padding: '2px 9px', borderRadius: 99, background: m.role === 'Broker' ? 'var(--st-booked-bg)' : 'var(--accent-soft)', color: m.role === 'Broker' ? 'var(--st-booked)' : 'var(--accent-deep)' }}>{m.role}</span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[['Projects', projs.length], ['Clients', clients.length], ['Deals', m.deals]].map(([k, v]) => (
                    <div key={k} style={{ flex: 1, padding: '8px 4px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', textAlign: 'center' }}>
                      <div className="num" style={{ fontSize: 16, fontWeight: 800, letterSpacing: '-.5px' }}>{v}</div>
                      <div style={{ fontSize: 10, color: 'var(--text-3)', fontWeight: 600 }}>{k}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, paddingTop: 11, borderTop: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--text-3)', whiteSpace: 'nowrap' }}>Closed <strong className="num" style={{ color: 'var(--accent-deep)' }}>{formatINR(m.value)}</strong></span>
                  {m.rating > 0 && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontWeight: 700, color: 'var(--clay)' }}><Icon name="star" size={13} fill={true} />{m.rating}</span>}
                </div>
              </Card>
            );
          })}
        </div>

        {/* activity log */}
        <Card style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Icon name="clock" size={16} style={{ color: 'var(--text-2)' }} />
            <span style={{ fontSize: 14, fontWeight: 700 }}>Assignment & Activity Log</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {ASSIGN_LOG.map((l, i) => {
              const [fg, bg] = LOG_COLOR[l.kind] || ['--text-2', '--surface-inset'];
              return (
                <div key={i} style={{ display: 'flex', gap: 11, padding: '10px 0', borderBottom: i < ASSIGN_LOG.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ width: 30, height: 30, borderRadius: '50%', background: `var(${bg})`, color: `var(${fg})`, display: 'grid', placeItems: 'center', flexShrink: 0 }}><Icon name={LOG_ICON[l.kind] || 'edit'} size={14} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, lineHeight: 1.4 }}><strong style={{ fontWeight: 700 }}>{l.actor}</strong> <span style={{ color: 'var(--text-2)' }}>{l.text}</span></div>
                    <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 1 }}>{l.target}</div>
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{l.when}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <MemberDrawer member={sel} onClose={() => setSel(null)} go={go} onToggleStatus={toggleStatus} />
      <OnboardModal open={onboard} onClose={() => setOnboard(false)} onCreate={onCreate} />
    </div>
  );
}

Object.assign(window, { TeamScreen });
