// data.jsx — SRILOK mock data layer + formatters
// Exposes everything on window for cross-file access.

// ---------- formatters ----------
function formatINR(n, opts = {}) {
  if (n == null || isNaN(n)) return '—';
  const abs = Math.abs(n);
  if (!opts.full) {
    if (abs >= 1e7) return '₹' + (n / 1e7).toFixed(opts.dp ?? 2).replace(/\.00$/, '') + ' Cr';
    if (abs >= 1e5) return '₹' + (n / 1e5).toFixed(opts.dp ?? 2).replace(/\.00$/, '') + ' L';
  }
  // indian grouping
  const s = Math.round(n).toString();
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  const grp = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return '₹' + (rest ? grp + ',' : '') + last3;
}
function formatNum(n) {
  return (n ?? 0).toLocaleString('en-IN');
}

const FACINGS = ['East', 'West', 'North', 'South', 'North-East', 'South-East'];
const PHASES = ['Phase 1', 'Phase 2', 'Phase 3'];

// ---------- projects ----------
const PROJECTS = [
  { id: 'PRJ-ELDORA', name: 'Eldora Greens', tag: 'Premium Villa Plots', location: 'Shadnagar, Hyderabad', launch: '12 Jan 2025', costCenter: 'CC-ELDORA', ratePerSqft: 4200, accent: '#1f6f54' },
  { id: 'PRJ-AVANA', name: 'Avana Meadows', tag: 'Gated Township', location: 'Devanahalli, Bengaluru', launch: '03 Mar 2025', costCenter: 'CC-AVANA', ratePerSqft: 6100, accent: '#2f6fb3' },
  { id: 'PRJ-SERAI', name: 'Serai Highlands', tag: 'Hillview Estates', location: 'Mulshi, Pune', launch: '21 Nov 2024', costCenter: 'CC-SERAI', ratePerSqft: 5300, accent: '#c0673a' },
  { id: 'PRJ-NILAYA', name: 'Nilaya Lakefront', tag: 'Waterfront Plots', location: 'Sarjapur, Bengaluru', launch: '08 May 2025', costCenter: 'CC-NILAYA', ratePerSqft: 7400, accent: '#6d5bbf' },
];

// ---------- plot generation ----------
const STATUSES = ['Available', 'Blocked', 'Booked', 'Sold'];
// weighted distribution per project (avail, blocked, booked, sold)
const DIST = {
  'PRJ-ELDORA': [0.40, 0.10, 0.22, 0.28],
  'PRJ-AVANA':  [0.55, 0.08, 0.20, 0.17],
  'PRJ-SERAI':  [0.30, 0.06, 0.18, 0.46],
  'PRJ-NILAYA': [0.68, 0.12, 0.14, 0.06],
};
const PLOT_COUNTS = { 'PRJ-ELDORA': 96, 'PRJ-AVANA': 120, 'PRJ-SERAI': 72, 'PRJ-NILAYA': 84 };

function seeded(seed) { let s = seed; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

function genPlots() {
  const out = [];
  PROJECTS.forEach((p, pi) => {
    const rng = seeded(pi * 1000 + 7);
    const count = PLOT_COUNTS[p.id];
    const dist = DIST[p.id];
    const cum = dist.reduce((a, v, i) => { a.push((a[i - 1] || 0) + v); return a; }, []);
    for (let i = 1; i <= count; i++) {
      const r = rng();
      let status = 'Available';
      for (let k = 0; k < cum.length; k++) { if (r <= cum[k]) { status = STATUSES[k]; break; } }
      const phase = PHASES[Math.floor(rng() * PHASES.length)];
      const sizes = [1200, 1500, 1800, 2000, 2400, 3000, 3600];
      const area = sizes[Math.floor(rng() * sizes.length)];
      const facing = FACINGS[Math.floor(rng() * FACINGS.length)];
      const premium = facing.includes('East') ? 1.06 : 1;
      const price = Math.round(area * p.ratePerSqft * premium / 1000) * 1000;
      const block = String.fromCharCode(65 + Math.floor((i - 1) / 12));
      out.push({
        id: `${p.id}-${block}${String((i - 1) % 12 + 1).padStart(2, '0')}`,
        plotNo: `${block}-${String((i - 1) % 12 + 1).padStart(2, '0')}`,
        project: p.id, phase, area, facing, price, status,
        corner: rng() > 0.82,
      });
    }
  });
  return out;
}
const PLOTS = genPlots();

function plotStats(projectId) {
  const scope = projectId && projectId !== 'all' ? PLOTS.filter(p => p.project === projectId) : PLOTS;
  const s = { Available: 0, Blocked: 0, Booked: 0, Sold: 0, total: scope.length, value: 0, soldValue: 0 };
  scope.forEach(p => { s[p.status]++; s.value += p.price; if (p.status === 'Sold' || p.status === 'Booked') s.soldValue += p.price; });
  return s;
}

// ---------- people ----------
const AGENTS = [
  { id: 'BRK-01', name: 'Rajesh Menon', role: 'Broker', initials: 'RM', phone: '+91 98480 11234', deals: 24, value: 184000000, rating: 4.8, region: 'Hyderabad' },
  { id: 'BRK-02', name: 'Fatima Sheikh', role: 'Broker', initials: 'FS', phone: '+91 99020 55621', deals: 19, value: 152000000, rating: 4.6, region: 'Bengaluru' },
  { id: 'AGT-04', name: 'Karthik Iyer', role: 'Agent', initials: 'KI', phone: '+91 90030 77810', deals: 14, value: 86000000, rating: 4.5, region: 'Pune' },
  { id: 'AGT-07', name: 'Neha Bansal', role: 'Agent', initials: 'NB', phone: '+91 98111 44520', deals: 11, value: 64000000, rating: 4.7, region: 'Bengaluru' },
  { id: 'AGT-09', name: 'Sunil Rao', role: 'Agent', initials: 'SR', phone: '+91 97400 90021', deals: 9, value: 51000000, rating: 4.2, region: 'Hyderabad' },
  { id: 'BRK-03', name: 'Anitha Reddy', role: 'Broker', initials: 'AR', phone: '+91 90100 33442', deals: 16, value: 121000000, rating: 4.4, region: 'Hyderabad' },
];

// ---------- leads ----------
const LEAD_STATUSES = ['New', 'Contacted', 'Visit Scheduled', 'Interested', 'Booked', 'Lost'];
const LEADS = [
  { id: 'LD-1042', name: 'Vikram Suri', phone: '+91 98765 21043', email: 'vikram.suri@gmail.com', source: 'WhatsApp', project: 'PRJ-AVANA', assignedTo: 'BRK-02', status: 'Interested', followUp: 'Tomorrow, 11:00 AM', budget: 9000000, created: '3 days ago',
    timeline: [
      { t: 'Lead created via WhatsApp campaign', when: '3 days ago', kind: 'create' },
      { t: 'First call — interested in Phase 2 east-facing', when: '3 days ago', kind: 'call' },
      { t: 'Site visit completed, rated 4★', when: 'Yesterday', kind: 'visit' },
      { t: 'Shortlisted plot B-07, negotiating price', when: '2h ago', kind: 'note' },
    ] },
  { id: 'LD-1039', name: 'Priya Nair', phone: '+91 99001 87265', email: 'priya.nair@outlook.com', source: 'Reference', project: 'PRJ-ELDORA', assignedTo: 'BRK-01', status: 'Visit Scheduled', followUp: 'Sat, 4:00 PM', budget: 12000000, created: '5 days ago',
    timeline: [
      { t: 'Referred by existing customer R. Menon', when: '5 days ago', kind: 'create' },
      { t: 'Sent brochure + price list', when: '4 days ago', kind: 'note' },
      { t: 'Site visit scheduled for Saturday', when: '1 day ago', kind: 'visit' },
    ] },
  { id: 'LD-1051', name: 'Mohammed Arif', phone: '+91 90042 33119', email: 'arif.m@gmail.com', source: 'Online', project: 'PRJ-NILAYA', assignedTo: 'AGT-07', status: 'New', followUp: 'Today, 6:00 PM', budget: 15000000, created: '6h ago',
    timeline: [{ t: 'Submitted enquiry on website', when: '6h ago', kind: 'create' }] },
  { id: 'LD-1033', name: 'Sneha Kulkarni', phone: '+91 98220 65540', email: 'sneha.k@gmail.com', source: 'Walk-in', project: 'PRJ-SERAI', assignedTo: 'AGT-04', status: 'Booked', followUp: '—', budget: 11000000, created: '2 weeks ago',
    timeline: [
      { t: 'Walk-in at Pune sales office', when: '2 weeks ago', kind: 'create' },
      { t: 'Two site visits, very keen', when: '10 days ago', kind: 'visit' },
      { t: 'Blocked plot C-03 with token', when: '8 days ago', kind: 'block' },
      { t: 'Booking confirmed', when: '5 days ago', kind: 'book' },
    ] },
  { id: 'LD-1047', name: 'Deepak Joshi', phone: '+91 97011 22087', email: 'deepak.joshi@gmail.com', source: 'WhatsApp', project: 'PRJ-AVANA', assignedTo: 'AGT-07', status: 'Contacted', followUp: 'Mon, 10:30 AM', budget: 8000000, created: '4 days ago',
    timeline: [
      { t: 'Lead from WhatsApp campaign', when: '4 days ago', kind: 'create' },
      { t: 'Spoke briefly, will revert on budget', when: '2 days ago', kind: 'call' },
    ] },
  { id: 'LD-1028', name: 'Lakshmi Venkat', phone: '+91 90088 41200', email: 'lakshmi.v@gmail.com', source: 'Reference', project: 'PRJ-ELDORA', assignedTo: 'BRK-03', status: 'Interested', followUp: 'Wed, 3:00 PM', budget: 14000000, created: '1 week ago',
    timeline: [
      { t: 'Referral lead', when: '1 week ago', kind: 'create' },
      { t: 'Site visit done, rated 5★', when: '4 days ago', kind: 'visit' },
      { t: 'Comparing A-09 vs A-11', when: '1 day ago', kind: 'note' },
    ] },
  { id: 'LD-1019', name: 'Rohit Bhatia', phone: '+91 98199 70043', email: 'rohit.b@gmail.com', source: 'Online', project: 'PRJ-NILAYA', assignedTo: 'AGT-09', status: 'Lost', followUp: '—', budget: 10000000, created: '3 weeks ago',
    timeline: [
      { t: 'Online enquiry', when: '3 weeks ago', kind: 'create' },
      { t: 'Budget mismatch, went with competitor', when: '1 week ago', kind: 'lost' },
    ] },
  { id: 'LD-1055', name: 'Ananya Das', phone: '+91 90211 88345', email: 'ananya.das@gmail.com', source: 'Walk-in', project: 'PRJ-AVANA', assignedTo: 'BRK-02', status: 'New', followUp: 'Today, 5:00 PM', budget: 9500000, created: '1 day ago',
    timeline: [{ t: 'Walk-in at Bengaluru office', when: '1 day ago', kind: 'create' }] },
];

// ---------- blockings ----------
function hoursFromNow(h) { return Date.now() + h * 3600 * 1000; }
const BLOCKINGS = [
  { id: 'BLK-308', plot: 'PRJ-AVANA-B07', customer: 'Vikram Suri', phone: '+91 98765 21043', agent: 'BRK-02', token: 180000, tokenPct: 2, created: '14h ago', expiry: hoursFromNow(58), status: 'Active' },
  { id: 'BLK-309', plot: 'PRJ-NILAYA-A03', customer: 'Mohammed Arif', phone: '+91 90042 33119', agent: 'AGT-07', token: 222000, tokenPct: 1.5, created: '2h ago', expiry: hoursFromNow(70), status: 'Active' },
  { id: 'BLK-305', plot: 'PRJ-ELDORA-A09', customer: 'Lakshmi Venkat', phone: '+91 90088 41200', agent: 'BRK-03', token: 151200, tokenPct: 2, created: '60h ago', expiry: hoursFromNow(8), status: 'Active' },
  { id: 'BLK-301', plot: 'PRJ-SERAI-C03', customer: 'Sneha Kulkarni', phone: '+91 98220 65540', agent: 'AGT-04', token: 132000, tokenPct: 1.5, created: '8 days ago', expiry: hoursFromNow(-120), status: 'Converted' },
];

// ---------- bookings ----------
const BOOKINGS = [
  { id: 'BKG-2041', plot: 'PRJ-SERAI-C03', plotNo: 'C-03', project: 'PRJ-SERAI', customer: 'Sneha Kulkarni', value: 11400000, date: '5 days ago', broker: 'AGT-04', agent: 'AGT-04', status: 'Confirmed', invoice: 'SINV-00231', paid: 0.18, docs: ['KYC — Aadhaar', 'PAN Card', 'Agreement to Sell'] },
  { id: 'BKG-2044', plot: 'PRJ-AVANA-D11', plotNo: 'D-11', project: 'PRJ-AVANA', customer: 'Suresh Pillai', value: 13720000, date: '2 days ago', broker: 'BRK-02', agent: 'AGT-07', status: 'Pending Approval', invoice: '—', paid: 0.02, docs: ['KYC — Aadhaar', 'PAN Card'] },
  { id: 'BKG-2039', plot: 'PRJ-ELDORA-B04', plotNo: 'B-04', project: 'PRJ-ELDORA', customer: 'Geeta Sharma', value: 10080000, date: '1 week ago', broker: 'BRK-01', agent: 'AGT-09', status: 'Confirmed', invoice: 'SINV-00224', paid: 0.45, docs: ['KYC — Aadhaar', 'PAN Card', 'Agreement to Sell', 'Bank Sanction'] },
  { id: 'BKG-2031', plot: 'PRJ-SERAI-A07', plotNo: 'A-07', project: 'PRJ-SERAI', customer: 'Imran Khan', value: 9540000, date: '3 weeks ago', broker: 'AGT-04', agent: 'AGT-04', status: 'Completed', invoice: 'SINV-00210', paid: 1.0, docs: ['KYC', 'PAN', 'Agreement', 'Sale Deed', 'Registration'] },
  { id: 'BKG-2046', plot: 'PRJ-NILAYA-A12', plotNo: 'A-12', project: 'PRJ-NILAYA', customer: 'Tanvi Mehta', value: 16280000, date: 'Yesterday', broker: 'BRK-02', agent: 'NB', status: 'Pending Approval', invoice: '—', paid: 0.015, docs: ['KYC — Aadhaar'] },
];

// ---------- payments ----------
const PAYMENTS = [
  { id: 'PAY-5521', booking: 'BKG-2041', customer: 'Sneha Kulkarni', type: 'Token', amount: 132000, date: '8 days ago', mode: 'UPI', ref: 'UPI/4471209', status: 'Cleared' },
  { id: 'PAY-5530', booking: 'BKG-2041', customer: 'Sneha Kulkarni', type: 'Advance', amount: 1140000, date: '5 days ago', mode: 'NEFT', ref: 'NEFT/HDFC/88123', status: 'Cleared' },
  { id: 'PAY-5512', booking: 'BKG-2039', customer: 'Geeta Sharma', type: 'Advance', amount: 1008000, date: '6 days ago', mode: 'Cheque', ref: 'CHQ/552310', status: 'Cleared' },
  { id: 'PAY-5540', booking: 'BKG-2039', customer: 'Geeta Sharma', type: 'Installment', amount: 3528000, date: '2 days ago', mode: 'NEFT', ref: 'NEFT/ICICI/22019', status: 'Cleared' },
  { id: 'PAY-5544', booking: 'BKG-2046', customer: 'Tanvi Mehta', type: 'Token', amount: 244200, date: 'Yesterday', mode: 'UPI', ref: 'UPI/5521340', status: 'Processing' },
];
const UPCOMING = [
  { booking: 'BKG-2041', customer: 'Sneha Kulkarni', type: 'Installment 1', amount: 2280000, due: 'in 6 days', overdue: false },
  { booking: 'BKG-2039', customer: 'Geeta Sharma', type: 'Installment 2', amount: 2016000, due: 'in 12 days', overdue: false },
  { booking: 'BKG-2044', customer: 'Suresh Pillai', type: 'Advance', amount: 1372000, due: 'in 2 days', overdue: false },
  { booking: 'BKG-2039', customer: 'Geeta Sharma', type: 'Installment 1', amount: 2016000, due: '3 days ago', overdue: true },
];

// ---------- commissions ----------
const COMMISSIONS = [
  { id: 'COM-901', booking: 'BKG-2031', party: 'Karthik Iyer', partyType: 'Agent', pct: 0.5, amount: 47700, status: 'Paid', je: 'JE-1190' },
  { id: 'COM-902', booking: 'BKG-2039', party: 'Rajesh Menon', partyType: 'Broker', pct: 2, amount: 201600, status: 'Approved', je: 'JE-1204' },
  { id: 'COM-903', booking: 'BKG-2039', party: 'Sunil Rao', partyType: 'Agent', pct: 0.5, amount: 50400, status: 'Approved', je: '—' },
  { id: 'COM-904', booking: 'BKG-2041', party: 'Karthik Iyer', partyType: 'Agent', pct: 0.5, amount: 57000, status: 'Pending', je: '—' },
  { id: 'COM-905', booking: 'BKG-2044', party: 'Fatima Sheikh', partyType: 'Broker', pct: 2, amount: 274400, status: 'Pending', je: '—' },
];

// ---------- activity feed ----------
const ACTIVITY = [
  { kind: 'book', who: 'Fatima Sheikh', text: 'submitted booking', target: 'BKG-2046 · Nilaya A-12', when: '32m ago' },
  { kind: 'pay', who: 'System', text: 'received token payment', target: '₹2.44 L · Tanvi Mehta', when: '1h ago' },
  { kind: 'block', who: 'Karthik Iyer', text: 'blocked plot', target: 'Nilaya A-03 · 72h timer', when: '2h ago' },
  { kind: 'visit', who: 'Rajesh Menon', text: 'logged site visit', target: 'Vikram Suri · 4★', when: '5h ago' },
  { kind: 'commission', who: 'Admin', text: 'approved commission', target: '₹2.01 L · R. Menon', when: '6h ago' },
  { kind: 'lead', who: 'Neha Bansal', text: 'created lead', target: 'Mohammed Arif · Nilaya', when: '6h ago' },
  { kind: 'sold', who: 'System', text: 'plot marked sold', target: 'Serai A-07 · registration done', when: 'Yesterday' },
];

// ---------- dashboard aggregates ----------
const ALL = plotStats('all');
const TOTAL_REVENUE = ALL.soldValue;
const REVENUE_SERIES = [ // monthly ₹ Cr, last 8 months
  { m: 'Oct', v: 4.2 }, { m: 'Nov', v: 5.1 }, { m: 'Dec', v: 6.8 }, { m: 'Jan', v: 5.9 },
  { m: 'Feb', v: 7.4 }, { m: 'Mar', v: 9.2 }, { m: 'Apr', v: 8.1 }, { m: 'May', v: 11.3 },
];
const COLLECTION_SERIES = [3.0, 3.8, 4.9, 4.1, 5.5, 6.9, 6.0, 8.4];
const FUNNEL = [
  { stage: 'Leads', v: 248 }, { stage: 'Contacted', v: 176 }, { stage: 'Site Visit', v: 98 },
  { stage: 'Blocked', v: 42 }, { stage: 'Booked', v: 27 },
];

function projName(id) { const p = PROJECTS.find(x => x.id === id); return p ? p.name : id; }
function agentName(id) { const a = AGENTS.find(x => x.id === id); return a ? a.name : id; }
function agentObj(id) { return AGENTS.find(x => x.id === id); }
function plotObj(id) { return PLOTS.find(x => x.id === id); }

Object.assign(window, {
  formatINR, formatNum,
  PROJECTS, PLOTS, plotStats, AGENTS, LEADS, LEAD_STATUSES, BLOCKINGS, BOOKINGS,
  PAYMENTS, UPCOMING, COMMISSIONS, ACTIVITY, ALL, TOTAL_REVENUE,
  REVENUE_SERIES, COLLECTION_SERIES, FUNNEL, STATUSES,
  projName, agentName, agentObj, plotObj,
});
