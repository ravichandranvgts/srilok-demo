// screen-projects.jsx — Project Management: list, create module, detail w/ assignment
const { useState: useStateP } = React;

function AssignTeamModal({ open, onClose, project, onAssign }) {
  const cur = ASSIGNMENTS[project?.id] || { brokers: [], agents: [] };
  const [sel, setSel] = useStateP([...cur.brokers, ...cur.agents]);
  useStateP && React.useEffect(() => { if (open) setSel([...((ASSIGNMENTS[project?.id]||{}).brokers||[]), ...((ASSIGNMENTS[project?.id]||{}).agents||[])]); }, [open, project]);
  if (!project) return null;
  const toggle = id => setSel(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  return (
    <Modal open={open} onClose={onClose} title="Assign Team" sub={`${project.name} · grant access to brokers & agents`} icon="userCheck" width={540}>
      <div style={{ padding: 'var(--pad)' }}>
        <div style={{ fontSize: 12.5, color: 'var(--text-2)', marginBottom: 12 }}>Selected members gain access to this project's plots and client records.</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 360, overflow: 'auto' }}>
          {AGENTS.map(a => {
            const on = sel.includes(a.id);
            return (
              <button key={a.id} onClick={() => toggle(a.id)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 13px', borderRadius: 'var(--r)', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
                border: `1px solid ${on ? 'var(--accent)' : 'var(--border-strong)'}`, background: on ? 'var(--accent-soft)' : 'var(--surface-2)' }}>
                <Avatar name={a.name} id={a.id} size={36} />
                <div style={{ flex: 1 }}><div style={{ fontSize: 13.5, fontWeight: 700 }}>{a.name}</div><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{a.role} · {a.region} · {a.deals} deals</div></div>
                <div style={{ width: 22, height: 22, borderRadius: 6, display: 'grid', placeItems: 'center', background: on ? 'var(--accent)' : 'var(--surface)', border: on ? 'none' : '1.5px solid var(--border-strong)', color: '#fff' }}>{on && <Icon name="check" size={14} stroke={3} />}</div>
              </button>
            );
          })}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, padding: 'var(--pad)', borderTop: '1px solid var(--border)' }}>
        <span className="num" style={{ fontSize: 12.5, color: 'var(--text-2)', fontWeight: 600 }}>{sel.length} member{sel.length !== 1 ? 's' : ''} selected</span>
        <div style={{ display: 'flex', gap: 10 }}>
          <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
          <Btn variant="primary" icon="check" onClick={() => { onAssign(project.id, sel); onClose(); }}>Save Assignment</Btn>
        </div>
      </div>
    </Modal>
  );
}

function CreateProjectModal({ open, onClose, onCreate }) {
  const [step, setStep] = useStateP(0);
  const [f, setF] = useStateP({ name: '', location: '', area: '', units: '', rate: '', launch: '' });
  const set = (k, v) => setF(s => ({ ...s, [k]: v }));
  const reset = () => { setStep(0); setF({ name: '', location: '', area: '', units: '', rate: '', launch: '' }); };
  return (
    <Modal open={open} onClose={() => { onClose(); reset(); }} title="Create Project" sub="Set up a new real-estate project master" icon="building" width={600}>
      <div style={{ padding: '18px 0 4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, padding: '0 var(--pad)' }}>
          {['Project Details', 'Configuration', 'Confirm'].map((s, i) => (
            <React.Fragment key={s}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 26, height: 26, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 12.5, fontWeight: 700, background: i < step ? 'var(--accent)' : i === step ? 'var(--accent-soft)' : 'var(--surface-inset)', color: i < step ? '#fff' : i === step ? 'var(--accent-deep)' : 'var(--text-3)', border: i === step ? '1.5px solid var(--accent)' : '1.5px solid transparent' }}>{i < step ? <Icon name="check" size={14} stroke={2.6} /> : i + 1}</div>
                <span style={{ fontSize: 12.5, fontWeight: i === step ? 700 : 500, color: i <= step ? 'var(--text)' : 'var(--text-3)', whiteSpace: 'nowrap' }}>{s}</span>
              </div>
              {i < 2 && <div style={{ flex: 1, height: 2, background: i < step ? 'var(--accent)' : 'var(--border)', margin: '0 12px' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div style={{ padding: 'var(--pad)' }}>
        {step === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
            <Field label="Project name"><TextInput placeholder="e.g. Eldora Greens" value={f.name} onChange={e => set('name', e.target.value)} /></Field>
            <Field label="Location"><TextInput placeholder="Area, City" value={f.location} onChange={e => set('location', e.target.value)} /></Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Field label="Total area"><TextInput placeholder="e.g. 42 acres" value={f.area} onChange={e => set('area', e.target.value)} /></Field>
              <Field label="Launch date"><TextInput placeholder="DD Mon YYYY" value={f.launch} onChange={e => set('launch', e.target.value)} /></Field>
            </div>
          </div>
        )}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Field label="Total plots / units"><TextInput placeholder="e.g. 96" value={f.units} onChange={e => set('units', e.target.value)} /></Field>
              <Field label="Base rate (₹/sq.ft)"><TextInput placeholder="e.g. 4200" value={f.rate} onChange={e => set('rate', e.target.value)} /></Field>
            </div>
            {/* live price-by-sqft calculator */}
            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden' }}>
              <div style={{ padding: '9px 14px', background: 'var(--surface-2)', fontSize: 11.5, fontWeight: 700, color: 'var(--text-2)', display: 'flex', alignItems: 'center', gap: 7, borderBottom: '1px solid var(--border)' }}><Icon name="percent" size={13} />AUTO-CALCULATED PLOT VALUE · rate × area</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
                {[1200, 1800, 2400, 3600].map((sz, i) => {
                  const r = Number(f.rate) || 0;
                  return (
                    <div key={sz} style={{ padding: '11px 12px', borderRight: i < 3 ? '1px solid var(--border)' : 'none', textAlign: 'center' }}>
                      <div className="num" style={{ fontSize: 11.5, color: 'var(--text-3)', fontWeight: 600 }}>{sz.toLocaleString('en-IN')} sq.ft</div>
                      <div className="num" style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-.4px', color: r ? 'var(--accent-deep)' : 'var(--text-3)', marginTop: 3 }}>{r ? formatINR(sz * r) : '—'}</div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
              {[['Token %', '2%'], ['Advance %', '10%'], ['Blocking', '72 hrs']].map(([k, v]) => (
                <div key={k} style={{ padding: 12, borderRadius: 'var(--r)', background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', fontWeight: 600 }}>{k}</div>
                  <div className="num" style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, padding: 12, background: 'var(--accent-soft)', borderRadius: 'var(--r)', fontSize: 12.5, color: 'var(--accent-deep)' }}>
              <Icon name="bolt" size={16} /><span>A <strong>Cost Center</strong> will be auto-created in ERPNext for project-wise P&amp;L tracking.</span>
            </div>
          </div>
        )}
        {step === 2 && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden' }}>
              {[['Project', f.name || '—'], ['Location', f.location || '—'], ['Area', f.area || '—'], ['Plots', f.units || '—'], ['Rate', f.rate ? '₹' + f.rate + '/sqft' : '—'], ['Launch', f.launch || '—']].map(([k, v], i, a) => (
                <div key={k} style={{ padding: '12px 14px', borderBottom: i < a.length - 2 ? '1px solid var(--border)' : 'none', borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)', fontWeight: 600 }}>{k}</div>
                  <div className="num" style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, display: 'flex', gap: 10, padding: 12, background: 'var(--st-available-bg)', borderRadius: 'var(--r)', fontSize: 12.5, color: 'var(--st-available)' }}>
              <Icon name="check" size={16} /><span>On creation, <strong>{f.units || 'N'}</strong> plots are generated as <strong>Available</strong>. Assign brokers next.</span>
            </div>
          </div>
        )}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: 'var(--pad)', borderTop: '1px solid var(--border)' }}>
        <Btn variant="ghost" onClick={() => step === 0 ? (onClose(), reset()) : setStep(step - 1)}>{step === 0 ? 'Cancel' : 'Back'}</Btn>
        <Btn variant="primary" disabled={step === 0 && !f.name} iconRight={step < 2 ? 'chevRight' : null} icon={step === 2 ? 'check' : null}
          onClick={() => { if (step < 2) setStep(step + 1); else { onCreate(f); onClose(); reset(); } }}>{step === 2 ? 'Create Project' : 'Continue'}</Btn>
      </div>
    </Modal>
  );
}

function ProjectDetailDrawer({ project, onClose, onOpenAssign, scopeUser }) {
  if (!project) return null;
  const meta = PROJECT_META[project.id] || {};
  const s = plotStats(project.id);
  const team = teamForProject(project.id);
  const soldPct = Math.round(((s.Sold + s.Booked) / s.total) * 100);
  return (
    <Drawer open={!!project} onClose={onClose} width={500}>
      <div style={{ padding: 'var(--pad)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div style={{ display: 'flex', gap: 13, alignItems: 'center' }}>
            <div style={{ width: 48, height: 48, borderRadius: 'var(--r)', background: project.accent, color: '#fff', display: 'grid', placeItems: 'center' }}><Icon name="building" size={24} /></div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-.4px' }}>{project.name}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{project.tag}</div>
            </div>
          </div>
          <IconBtn name="x" onClick={onClose} />
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          <Status s={meta.status || 'Active'} />
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, padding: '3px 10px', borderRadius: 99, background: meta.approval === 'Approval Pending' ? 'var(--st-blocked-bg)' : 'var(--st-available-bg)', color: meta.approval === 'Approval Pending' ? 'var(--st-blocked)' : 'var(--st-available)' }}><Icon name="check" size={12} />{meta.approval}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, padding: '3px 10px', borderRadius: 99, background: 'var(--surface-inset)', color: 'var(--text-2)' }}><Icon name="pin" size={12} />{project.location}</span>
        </div>

        {/* sell-through */}
        <div style={{ padding: 16, background: 'var(--surface-2)', borderRadius: 'var(--r)', marginBottom: 16, border: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 9 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)' }}>Sell-through</span>
            <span className="num" style={{ fontSize: 13, fontWeight: 700 }}>{soldPct}% · {formatINR(s.soldValue)}</span>
          </div>
          <Progress value={soldPct / 100} height={8} />
          <div style={{ display: 'flex', gap: 14, marginTop: 12, fontSize: 12 }}>
            {[['Available', s.Available, '--st-available'], ['Blocked', s.Blocked, '--st-blocked'], ['Booked', s.Booked, '--st-booked'], ['Sold', s.Sold, '--st-sold']].map(([k, v, c]) => (
              <div key={k} style={{ flex: 1 }}><div style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 7, height: 7, borderRadius: 2, background: `var(${c})` }} /><span style={{ color: 'var(--text-3)', fontSize: 11 }}>{k}</span></div><div className="num" style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>{v}</div></div>
            ))}
          </div>
        </div>

        {/* master info */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid var(--border)', borderRadius: 'var(--r)', overflow: 'hidden', marginBottom: 16 }}>
          {[['RERA', meta.rera], ['Area', meta.area], ['Launch', project.launch], ['Cost Center', project.costCenter], ['Base Rate', '₹' + project.ratePerSqft + '/sqft'], ['Total Plots', s.total]].map(([k, v], i, a) => (
            <div key={k} style={{ padding: '11px 14px', borderBottom: i < a.length - 2 ? '1px solid var(--border)' : 'none', borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{k}</div>
              <div className="num" style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>

        {/* assigned team */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 11 }}>
          <div style={{ fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 7 }}><Icon name="userCheck" size={15} />Assigned Team ({team.length})</div>
          {!scopeUser && <Btn variant="soft" size="sm" icon="plus" onClick={() => onOpenAssign(project)}>Assign</Btn>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
          {team.length ? team.map(m => (
            <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '9px 12px', background: 'var(--surface-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--border)' }}>
              <Avatar name={m.name} id={m.id} size={32} />
              <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600 }}>{m.name}</div><div style={{ fontSize: 11, color: 'var(--text-3)' }}>{m.region}</div></div>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 9px', borderRadius: 99, background: m.role === 'Broker' ? 'var(--st-booked-bg)' : 'var(--accent-soft)', color: m.role === 'Broker' ? 'var(--st-booked)' : 'var(--accent-deep)' }}>{m.role}</span>
            </div>
          )) : <div style={{ fontSize: 12.5, color: 'var(--text-3)', padding: '8px 0' }}>No team assigned yet.</div>}
        </div>

        {/* documents */}
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 11, display: 'flex', alignItems: 'center', gap: 7 }}><Icon name="doc" size={15} />Documents</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {(meta.docs || []).map(d => (
            <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 'var(--r-sm)', border: '1px solid var(--border)' }}>
              <Icon name="doc" size={16} style={{ color: 'var(--text-2)' }} />
              <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{d}</span>
              <Icon name="download" size={15} style={{ color: 'var(--text-3)' }} />
            </div>
          ))}
        </div>
      </div>
    </Drawer>
  );
}

function ProjectsScreen({ go, scopeUser }) {
  const [assignments, setAssignments] = useStateP(ASSIGNMENTS);
  const [sel, setSel] = useStateP(null);
  const [create, setCreate] = useStateP(false);
  const [assignFor, setAssignFor] = useStateP(null);
  const [extra, setExtra] = useStateP([]); // newly created projects

  const visible = scopeUser ? PROJECTS.filter(p => assignedProjects(scopeUser).includes(p.id)) : PROJECTS;

  const onAssign = (pid, ids) => {
    const brokers = ids.filter(i => agentObj(i)?.role === 'Broker');
    const agents = ids.filter(i => agentObj(i)?.role === 'Agent');
    ASSIGNMENTS[pid] = { ...(ASSIGNMENTS[pid] || {}), brokers, agents };
    setAssignments({ ...ASSIGNMENTS });
  };
  const onCreate = (f) => {
    const id = 'PRJ-NEW' + extra.length;
    setExtra([...extra, { id, name: f.name, tag: 'New Project', location: f.location, launch: f.launch, costCenter: 'CC-NEW', ratePerSqft: Number(f.rate) || 4000, accent: '#6d5bbf', _units: f.units }]);
    ASSIGN_LOG.unshift({ kind: 'project', actor: 'Aditya Verma', text: 'created project', target: `${f.name} · ${f.units || 0} plots`, when: 'just now' });
  };

  const all = scopeUser ? visible : [...PROJECTS, ...extra];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)', animation: 'fadeUp .4s ease' }}>
      <SectionTitle icon="building" title={scopeUser ? 'My Projects' : 'Project Management'} sub={scopeUser ? 'Projects assigned to you' : 'Project masters · assignment · documents · lifecycle'}
        right={!scopeUser && <Btn variant="primary" size="sm" icon="plus" onClick={() => setCreate(true)}>Create Project</Btn>} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 'var(--gap)' }}>
        {all.map(p => {
          const meta = PROJECT_META[p.id] || { status: 'New Launch', area: p._units ? p._units + ' plots' : '—', approval: 'Draft' };
          const s = p._units ? { total: +p._units || 0, Available: +p._units || 0, Blocked: 0, Booked: 0, Sold: 0, soldValue: 0, value: 0 } : plotStats(p.id);
          const team = ASSIGNMENTS[p.id] ? teamForProject(p.id) : [];
          const soldPct = s.total ? Math.round(((s.Sold + s.Booked) / s.total) * 100) : 0;
          return (
            <Card key={p.id} hover onClick={() => setSel(p)} style={{ display: 'flex', flexDirection: 'column', gap: 14, cursor: 'pointer' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ width: 46, height: 46, borderRadius: 'var(--r)', background: p.accent, color: '#fff', display: 'grid', placeItems: 'center', flexShrink: 0 }}><Icon name="building" size={23} /></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-.3px' }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="pin" size={12} />{p.location}</div>
                </div>
                <Status s={meta.status} size="sm" />
              </div>

              <div style={{ display: 'flex', gap: 14 }}>
                {[['Plots', s.total], ['Sold', s.Sold + s.Booked], ['Available', s.Available]].map(([k, v]) => (
                  <div key={k}><div className="num" style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-.5px' }}>{v}</div><div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{k}</div></div>
                ))}
                <div style={{ marginLeft: 'auto', textAlign: 'right' }}><div className="num" style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-.5px', color: 'var(--accent-deep)', whiteSpace: 'nowrap' }}>{formatINR(s.soldValue)}</div><div style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>Revenue</div></div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--text-3)', marginBottom: 5 }}><span style={{ whiteSpace: 'nowrap' }}>Sell-through</span><span className="num" style={{ fontWeight: 700, color: 'var(--text-2)' }}>{soldPct}%</span></div>
                <Progress value={soldPct / 100} height={6} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {team.slice(0, 4).map((m, i) => (
                    <div key={m.id} style={{ marginLeft: i ? -8 : 0, border: '2px solid var(--surface)', borderRadius: '50%' }}><Avatar name={m.name} id={m.id} size={28} /></div>
                  ))}
                  <span style={{ fontSize: 12, color: 'var(--text-3)', marginLeft: team.length ? 8 : 0, fontWeight: 600 }}>{team.length ? `${team.length} assigned` : 'No team'}</span>
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 3 }}>Details<Icon name="chevRight" size={14} /></span>
              </div>
            </Card>
          );
        })}
      </div>

      <ProjectDetailDrawer project={sel} onClose={() => setSel(null)} onOpenAssign={setAssignFor} scopeUser={scopeUser} />
      <AssignTeamModal open={!!assignFor} onClose={() => setAssignFor(null)} project={assignFor} onAssign={onAssign} />
      <CreateProjectModal open={create} onClose={() => setCreate(false)} onCreate={onCreate} />
    </div>
  );
}

Object.assign(window, { ProjectsScreen, AssignTeamModal });
