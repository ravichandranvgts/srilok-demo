// screen-dashboard.jsx — Admin overview
const { useState: useStateD } = React;

function StatCard({ label, value, sub, delta, spark, sparkColor, icon, accent }) {
  return (
    <Card hover style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{ width: 32, height: 32, borderRadius: 'var(--r-xs)', background: accent || 'var(--accent-soft)', color: 'var(--accent-deep)', display: 'grid', placeItems: 'center' }}>
            <Icon name={icon} size={17} />
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-2)' }}>{label}</span>
        </div>
        {delta != null && <Delta v={delta} />}
      </div>
      <div>
        <div className="num" style={{ fontSize: 27, fontWeight: 800, letterSpacing: '-1px', lineHeight: 1.05 }}>{value}</div>
        {sub && <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 4 }}>{sub}</div>}
      </div>
      {spark && <div style={{ marginTop: -2 }}><Sparkline data={spark} color={sparkColor || 'var(--accent)'} w={240} h={32} /></div>}
    </Card>
  );
}

function ActivityIconKind({ kind }) {
  const map = {
    book: ['file', 'var(--st-booked)', 'var(--st-booked-bg)'],
    pay: ['wallet', 'var(--st-available)', 'var(--st-available-bg)'],
    block: ['lock', 'var(--st-blocked)', 'var(--st-blocked-bg)'],
    visit: ['pin', 'var(--clay)', 'var(--clay-soft)'],
    commission: ['percent', 'var(--st-sold)', 'var(--st-sold-bg)'],
    lead: ['users', 'var(--st-booked)', 'var(--st-booked-bg)'],
    sold: ['check', 'var(--st-available)', 'var(--st-available-bg)'],
  };
  const [ic, fg, bg] = map[kind] || ['sparkle', 'var(--text-2)', 'var(--surface-inset)'];
  return <div style={{ width: 32, height: 32, borderRadius: '50%', background: bg, color: fg, display: 'grid', placeItems: 'center', flexShrink: 0 }}><Icon name={ic} size={15} /></div>;
}

function DashboardScreen({ project, go }) {
  const s = plotStats(project);
  const donutSegs = [
    { label: 'Available', v: s.Available, color: 'var(--st-available)' },
    { label: 'Blocked', v: s.Blocked, color: 'var(--st-blocked)' },
    { label: 'Booked', v: s.Booked, color: 'var(--st-booked)' },
    { label: 'Sold', v: s.Sold, color: 'var(--st-sold)' },
  ];
  const pendingPay = UPCOMING.reduce((a, u) => a + u.amount, 0);
  const conv = Math.round((FUNNEL[4].v / FUNNEL[0].v) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap)', animation: 'fadeUp .4s ease' }}>
      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--gap)' }}>
        <StatCard label="Total Revenue" value={formatINR(TOTAL_REVENUE)} sub="Booked + sold value" delta={14.2}
          icon="trend" spark={COLLECTION_SERIES} />
        <StatCard label="Collections (MTD)" value="₹8.4 Cr" sub="Across 5 active bookings" delta={9.1}
          icon="wallet" spark={[3,3.8,4.9,4.1,5.5,6.9,6,8.4]} sparkColor="var(--clay)" accent="var(--clay-soft)" />
        <StatCard label="Available Plots" value={formatNum(s.Available)} sub={`of ${formatNum(s.total)} total inventory`} delta={-3.4}
          icon="grid" />
        <StatCard label="Lead Conversion" value={conv + '%'} sub={`${FUNNEL[4].v} booked of ${FUNNEL[0].v} leads`} delta={2.8}
          icon="trend" spark={[12,14,11,15,17,16,19,conv]} accent="var(--st-booked-bg)" />
      </div>

      {/* revenue + donut */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 'var(--gap)' }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-.3px', whiteSpace: 'nowrap' }}>Revenue &amp; Collections</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-2)', marginTop: 1 }}>Last 8 months · ₹ Crore</div>
            </div>
            <div style={{ display: 'flex', gap: 16, fontSize: 12, fontWeight: 600 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-2)' }}><span style={{ width: 14, height: 3, borderRadius: 2, background: 'var(--accent)' }} />Bookings</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-2)' }}><span style={{ width: 14, height: 3, borderRadius: 2, background: 'var(--clay)' }} />Collections</span>
            </div>
          </div>
          <AreaChart data={REVENUE_SERIES.map(r => r.v)} secondary={COLLECTION_SERIES} labels={REVENUE_SERIES.map(r => r.m)} height={236} />
        </Card>

        <Card>
          <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-.3px', marginBottom: 16 }}>Plot Inventory Status</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <Donut segments={donutSegs} centerLabel={formatNum(s.total)} centerSub="Total Plots" />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 11 }}>
              {donutSegs.map(seg => (
                <div key={seg.label} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <span style={{ width: 9, height: 9, borderRadius: 3, background: seg.color }} />
                  <span style={{ fontSize: 13, color: 'var(--text-2)', flex: 1 }}>{seg.label}</span>
                  <span className="num" style={{ fontSize: 14, fontWeight: 700 }}>{seg.v}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* funnel + activity + performers */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.25fr 1fr', gap: 'var(--gap)' }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-.3px' }}>Sales Funnel</div>
            <button onClick={() => go('leads')} style={ghostLink}>View leads <Icon name="chevRight" size={13} /></button>
          </div>
          <Funnel data={FUNNEL} />
        </Card>

        <Card style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-.3px' }}>Recent Activity</div>
            <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--st-available)', display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 7, height: 7, borderRadius: 99, background: 'var(--st-available)' }} />Live
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {ACTIVITY.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 11, padding: '8px 0', borderBottom: i < ACTIVITY.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <ActivityIconKind kind={a.kind} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, lineHeight: 1.35 }}>
                    <strong style={{ fontWeight: 700 }}>{a.who}</strong> <span style={{ color: 'var(--text-2)' }}>{a.text}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.target}</div>
                </div>
                <span style={{ fontSize: 11.5, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{a.when}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-.3px' }}>Top Performers</div>
            <button onClick={() => go('reports')} style={ghostLink}>Reports <Icon name="chevRight" size={13} /></button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
            {AGENTS.slice(0, 5).sort((a, b) => b.value - a.value).map((a, i) => (
              <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                <span style={{ width: 18, fontSize: 12, fontWeight: 700, color: 'var(--text-3)' }} className="num">{i + 1}</span>
                <Avatar name={a.name} id={a.id} size={32} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{a.role} · {a.deals} deals</div>
                </div>
                <span className="num" style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-deep)' }}>{formatINR(a.value)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* projects overview */}
      <Card pad={false}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px var(--pad)' }}>
          <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-.3px' }}>Projects Overview</div>
          <Btn variant="outline" size="sm" icon="building" onClick={() => go('inventory')}>Manage inventory</Btn>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
            <thead>
              <tr style={{ background: 'var(--surface-2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                {['Project', 'Location', 'Total', 'Available', 'Booked', 'Sold', 'Inventory Value', 'Sold %'].map((h, i) => (
                  <th key={h} style={{ textAlign: i > 1 ? 'right' : 'left', padding: '11px var(--pad)', fontSize: 11.5, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '.4px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PROJECTS.map(p => {
                const ps = plotStats(p.id);
                const soldPct = Math.round(((ps.Sold + ps.Booked) / ps.total) * 100);
                return (
                  <tr key={p.id} style={{ borderBottom: '1px solid var(--border)', cursor: 'pointer' }}
                    onClick={() => go('inventory', { project: p.id })}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td style={{ padding: '13px var(--pad)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                        <div style={{ width: 34, height: 34, borderRadius: 'var(--r-xs)', background: p.accent, display: 'grid', placeItems: 'center', color: '#fff' }}><Icon name="building" size={17} /></div>
                        <div>
                          <div style={{ fontWeight: 700 }}>{p.name}</div>
                          <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{p.tag}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '13px var(--pad)', color: 'var(--text-2)' }}>{p.location}</td>
                    <td className="num" style={{ padding: '13px var(--pad)', textAlign: 'right', fontWeight: 600 }}>{ps.total}</td>
                    <td className="num" style={{ padding: '13px var(--pad)', textAlign: 'right', color: 'var(--st-available)', fontWeight: 600 }}>{ps.Available}</td>
                    <td className="num" style={{ padding: '13px var(--pad)', textAlign: 'right', color: 'var(--st-booked)', fontWeight: 600 }}>{ps.Booked}</td>
                    <td className="num" style={{ padding: '13px var(--pad)', textAlign: 'right', color: 'var(--st-sold)', fontWeight: 600 }}>{ps.Sold}</td>
                    <td className="num" style={{ padding: '13px var(--pad)', textAlign: 'right', fontWeight: 700 }}>{formatINR(ps.value)}</td>
                    <td style={{ padding: '13px var(--pad)', textAlign: 'right', minWidth: 120 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9, justifyContent: 'flex-end' }}>
                        <div style={{ width: 64 }}><Progress value={soldPct / 100} height={6} /></div>
                        <span className="num" style={{ fontWeight: 700, width: 34 }}>{soldPct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

const ghostLink = {
  border: 'none', background: 'transparent', color: 'var(--accent)', fontWeight: 600, fontSize: 12.5,
  cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 3, fontFamily: 'inherit',
};

Object.assign(window, { DashboardScreen, StatCard, ghostLink });
