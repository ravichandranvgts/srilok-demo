// screen-leads.jsx — Lead management: kanban / list, detail drawer, create modal
const { useState: useStateL } = React;

const SRC_ICON = { 'WhatsApp': 'msg', 'Reference': 'users', 'Online': 'external', 'Walk-in': 'home' };
const TL_ICON = { create: 'sparkle', call: 'phone', visit: 'pin', note: 'edit', block: 'lock', book: 'file', lost: 'x' };

function LeadCard({ lead, onClick, compact }) {
  return (
    <Card hover pad={false} onClick={onClick} style={{ padding: 13 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 8 }}>
        <Avatar name={lead.name} id={lead.id} size={32} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lead.name}</div>
          <div className="num" style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{lead.id}</div>
        </div>
        <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--surface-inset)', color: 'var(--text-2)', display: 'grid', placeItems: 'center' }} title={lead.source}>
          <Icon name={SRC_ICON[lead.source]} size={13} />
        </div>
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-2)', display: 'flex', alignItems: 'center', gap: 5, marginBottom: 8 }}>
        <Icon name="building" size={13} />{projName(lead.project)}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="num" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--accent-deep)' }}>{formatINR(lead.budget)}</span>
        <span style={{ fontSize: 11, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="clock" size={12} />{lead.followUp === '—' ? lead.created : lead.followUp}</span>
      </div>
    </Card>
  );
}

function LeadDrawer({ lead, onClose }) {
  if (!lead) return null;
  const ag = agentObj(lead.assignedTo);
  return (
    <Drawer open={!!lead} onClose={onClose} width={460}>
      <div style={{ padding: 'var(--pad)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
          <div style={{ display: 'flex', gap: 13, alignItems: 'center' }}>
            <Avatar name={lead.name} id={lead.id} size={48} />
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-.4px' }}>{lead.name}</div>
              <div className="num" style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{lead.id} · {lead.created}</div>
            </div>
          </div>
          <IconBtn name="x" onClick={onClose} />
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
          <Btn variant="primary" size="sm" icon="phone" full>Call</Btn>
          <Btn variant="soft" size="sm" icon="msg" full>WhatsApp</Btn>
          <Btn variant="outline" size="sm" icon="calendar" full>Visit</Btn>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden', marginBottom: 18 }}>
          {[['Status', null], ['Budget', formatINR(lead.budget)], ['Source', lead.source], ['Project', projName(lead.project)], ['Phone', lead.phone], ['Follow-up', lead.followUp]].map(([k, v], i, arr) => (
            <div key={k} style={{ padding: '11px 14px', borderBottom: i < arr.length - 2 ? '1px solid var(--border)' : 'none', borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600, marginBottom: 3 }}>{k}</div>
              {k === 'Status' ? <Status s={lead.status} size="sm" /> : <div className="num" style={{ fontSize: 13, fontWeight: 600 }}>{v}</div>}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '11px 14px', background: 'var(--surface-2)', borderRadius: 'var(--r)', marginBottom: 20 }}>
          <Avatar name={ag.name} id={ag.id} size={34} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11.5, color: 'var(--text-3)', fontWeight: 600 }}>Assigned to</div>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>{ag.name} · {ag.role}</div>
          </div>
        </div>

        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 7 }}><Icon name="clock" size={15} />Activity Timeline</div>
        <div style={{ position: 'relative', paddingLeft: 8 }}>
          {lead.timeline.slice().reverse().map((t, i, arr) => (
            <div key={i} style={{ display: 'flex', gap: 13, position: 'relative', paddingBottom: i < arr.length - 1 ? 20 : 0 }}>
              {i < arr.length - 1 && <div style={{ position: 'absolute', left: 14, top: 30, bottom: 0, width: 2, background: 'var(--border)' }} />}
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: i === 0 ? 'var(--accent)' : 'var(--surface-inset)', color: i === 0 ? '#fff' : 'var(--text-2)', display: 'grid', placeItems: 'center', flexShrink: 0, zIndex: 1 }}>
                <Icon name={TL_ICON[t.kind] || 'edit'} size={14} />
              </div>
              <div style={{ paddingTop: 4 }}>
                <div style={{ fontSize: 13, fontWeight: i === 0 ? 600 : 500, lineHeight: 1.4 }}>{t.t}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{t.when}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Drawer>
  );
}

function CreateLeadModal({ open, onClose, onCreate }) {
  const [f, setF] = useStateL({ name: '', phone: '', source: 'WhatsApp', project: PROJECTS[0].id, assignedTo: AGENTS[0].id, budget: '' });
  const set = (k, v) => setF(s => ({ ...s, [k]: v }));
  const submit = () => { if (!f.name) return; onCreate(f); onClose(); setF({ name: '', phone: '', source: 'WhatsApp', project: PROJECTS[0].id, assignedTo: AGENTS[0].id, budget: '' }); };
  return (
    <Modal open={open} onClose={onClose} title="New Lead" sub="Capture a prospect and assign for follow-up" icon="users" width={520}>
      <div style={{ padding: 'var(--pad)', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Customer name"><TextInput placeholder="Full name" value={f.name} onChange={e => set('name', e.target.value)} /></Field>
          <Field label="Phone"><TextInput placeholder="+91…" value={f.phone} onChange={e => set('phone', e.target.value)} /></Field>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Source"><SelectInput value={f.source} onChange={v => set('source', v)} options={['WhatsApp', 'Reference', 'Online', 'Walk-in']} /></Field>
          <Field label="Budget"><TextInput placeholder="₹ in lakhs" value={f.budget} onChange={e => set('budget', e.target.value)} /></Field>
        </div>
        <Field label="Project of interest"><SelectInput value={f.project} onChange={v => set('project', v)} options={PROJECTS.map(p => ({ value: p.id, label: p.name }))} /></Field>
        <Field label="Assign to"><SelectInput value={f.assignedTo} onChange={v => set('assignedTo', v)} options={AGENTS.map(a => ({ value: a.id, label: `${a.name} · ${a.role}` }))} /></Field>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, padding: 'var(--pad)', borderTop: '1px solid var(--border)' }}>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn variant="primary" icon="check" onClick={submit}>Create Lead</Btn>
      </div>
    </Modal>
  );
}

function LeadsScreen() {
  const [view, setView] = useStateL('kanban');
  const [leads, setLeads] = useStateL(LEADS);
  const [sel, setSel] = useStateL(null);
  const [create, setCreate] = useStateL(false);
  const [srcF, setSrcF] = useStateL('all');

  const shown = srcF === 'all' ? leads : leads.filter(l => l.source === srcF);
  const cols = LEAD_STATUSES.filter(s => s !== 'Lost');

  const onCreate = (f) => {
    const id = 'LD-' + (1056 + leads.length);
    setLeads([{ ...f, id, email: '', status: 'New', followUp: 'Today', created: 'just now', budget: Number(f.budget) * 100000 || 8000000, timeline: [{ t: 'Lead created manually', when: 'just now', kind: 'create' }] }, ...leads]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)', animation: 'fadeUp .4s ease' }}>
      <SectionTitle icon="users" title="Lead Management" sub={`${leads.length} active leads across all projects`}
        right={<div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ width: 150 }}><SelectInput value={srcF} onChange={setSrcF} options={[{ value: 'all', label: 'All sources' }, 'WhatsApp', 'Reference', 'Online', 'Walk-in']} /></div>
          <Segmented size="sm" value={view} onChange={setView} options={[{ value: 'kanban', label: 'Board' }, { value: 'list', label: 'List' }]} />
          <Btn variant="primary" size="sm" icon="plus" onClick={() => setCreate(true)}>New Lead</Btn>
        </div>} />

      {view === 'kanban' ? (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols.length}, minmax(0,1fr))`, gap: 14, alignItems: 'start' }}>
          {cols.map(col => {
            const items = shown.filter(l => l.status === col);
            const [fg] = STATUS_MAP[col] || ['--text-2'];
            return (
              <div key={col} style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '0 2px' }}>
                  <span style={{ width: 8, height: 8, borderRadius: 99, background: `var(${fg})` }} />
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{col}</span>
                  <span className="num" style={{ fontSize: 11.5, color: 'var(--text-3)', fontWeight: 600 }}>{items.length}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minHeight: 60, background: 'var(--surface-2)', borderRadius: 'var(--r)', padding: 10, border: '1px dashed var(--border)' }}>
                  {items.map(l => <LeadCard key={l.id} lead={l} onClick={() => setSel(l)} />)}
                  {items.length === 0 && <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-3)', padding: '14px 0' }}>—</div>}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <Card pad={false}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
            <thead>
              <tr style={{ background: 'var(--surface-2)', borderBottom: '1px solid var(--border)' }}>
                {['Lead', 'Project', 'Source', 'Budget', 'Assigned', 'Status', 'Follow-up', ''].map((h, i) => (
                  <th key={i} style={{ textAlign: h === 'Budget' ? 'right' : 'left', padding: '11px var(--pad)', fontSize: 11.5, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '.4px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map(l => (
                <tr key={l.id} onClick={() => setSel(l)} style={{ borderBottom: '1px solid var(--border)', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '11px var(--pad)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Avatar name={l.name} id={l.id} size={30} />
                      <div><div style={{ fontWeight: 700 }}>{l.name}</div><div className="num" style={{ fontSize: 11, color: 'var(--text-3)' }}>{l.id}</div></div>
                    </div>
                  </td>
                  <td style={{ padding: '11px var(--pad)', color: 'var(--text-2)' }}>{projName(l.project)}</td>
                  <td style={{ padding: '11px var(--pad)', color: 'var(--text-2)' }}>{l.source}</td>
                  <td className="num" style={{ padding: '11px var(--pad)', textAlign: 'right', fontWeight: 700 }}>{formatINR(l.budget)}</td>
                  <td style={{ padding: '11px var(--pad)', color: 'var(--text-2)' }}>{agentName(l.assignedTo)}</td>
                  <td style={{ padding: '11px var(--pad)' }}><Status s={l.status} size="sm" /></td>
                  <td style={{ padding: '11px var(--pad)', color: 'var(--text-2)' }}>{l.followUp}</td>
                  <td style={{ padding: '11px var(--pad)', color: 'var(--text-3)' }}><Icon name="chevRight" size={16} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      <LeadDrawer lead={sel} onClose={() => setSel(null)} />
      <CreateLeadModal open={create} onClose={() => setCreate(false)} onCreate={onCreate} />
    </div>
  );
}

Object.assign(window, { LeadsScreen });
