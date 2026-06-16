// data-team.jsx — assignments, clients, activity log, role-scope helpers
// Loads after data.jsx. Exposes to window.

// ---------- project ↔ broker/agent assignments ----------
const ASSIGNMENTS = {
  'PRJ-ELDORA': { brokers: ['BRK-01'], agents: ['AGT-09'], since: '14 Jan 2025' },
  'PRJ-AVANA':  { brokers: ['BRK-01', 'BRK-02'], agents: ['AGT-07'], since: '05 Mar 2025' },
  'PRJ-SERAI':  { brokers: ['BRK-03'], agents: ['AGT-04'], since: '23 Nov 2024' },
  'PRJ-NILAYA': { brokers: ['BRK-02'], agents: ['AGT-07', 'AGT-09'], since: '10 May 2025' },
};

function assignedProjects(userId) {
  if (!userId) return PROJECTS.map(p => p.id);
  return Object.keys(ASSIGNMENTS).filter(pid => {
    const a = ASSIGNMENTS[pid];
    return a.brokers.includes(userId) || a.agents.includes(userId);
  });
}
function isAssigned(projectId, userId) {
  if (!userId) return true;
  const a = ASSIGNMENTS[projectId];
  return a && (a.brokers.includes(userId) || a.agents.includes(userId));
}
function teamForProject(projectId) {
  const a = ASSIGNMENTS[projectId] || { brokers: [], agents: [] };
  return [...a.brokers, ...a.agents].map(id => agentObj(id)).filter(Boolean);
}
function plotsForUser(userId) {
  const projs = assignedProjects(userId);
  return PLOTS.filter(p => projs.includes(p.project));
}

// ---------- project extra metadata ----------
const PROJECT_META = {
  'PRJ-ELDORA': { status: 'Active', approval: 'RERA Approved', rera: 'P02400005821', area: '42 acres', amenities: ['Clubhouse', 'Gated', 'Parks', '40ft Roads'], docs: ['Master Layout Plan', 'RERA Certificate', 'Title Deed', 'Encumbrance Cert.', 'Price Sheet'] },
  'PRJ-AVANA':  { status: 'Active', approval: 'RERA Approved', rera: 'PRM/KA/RERA/1251', area: '68 acres', amenities: ['Clubhouse', 'Pool', 'Gated', 'Sports Zone', 'Parks'], docs: ['Master Layout Plan', 'RERA Certificate', 'Title Deed', 'Brochure', 'Price Sheet'] },
  'PRJ-SERAI':  { status: 'Selling Fast', approval: 'RERA Approved', rera: 'P52100048210', area: '36 acres', amenities: ['Hill View', 'Gated', 'Parks', 'Amphitheatre'], docs: ['Master Layout Plan', 'RERA Certificate', 'Title Deed', 'NA Conversion'] },
  'PRJ-NILAYA': { status: 'New Launch', approval: 'Approval Pending', rera: 'Applied', area: '54 acres', amenities: ['Lakefront', 'Clubhouse', 'Gated', 'Jogging Track'], docs: ['Master Layout Plan', 'Draft Brochure', 'Title Deed'] },
};

// ---------- clients (converted / in-progress customers) ----------
const CLIENTS = [
  { id: 'CL-3001', name: 'Sneha Kulkarni', phone: '+91 98220 65540', email: 'sneha.k@gmail.com', project: 'PRJ-SERAI', broker: 'BRK-03', agent: 'AGT-04', status: 'Booked', plots: ['C-03'], value: 11400000, since: '2 weeks ago', lastContact: '5 days ago', visits: 2, enquiries: 1,
    comms: [{ kind: 'call', text: 'Confirmed booking & token paid', when: '8 days ago' }, { kind: 'msg', text: 'Shared agreement draft on WhatsApp', when: '6 days ago' }, { kind: 'visit', text: 'Final site visit before booking', when: '10 days ago' }] },
  { id: 'CL-3002', name: 'Geeta Sharma', phone: '+91 98480 22119', email: 'geeta.sharma@gmail.com', project: 'PRJ-ELDORA', broker: 'BRK-01', agent: 'AGT-09', status: 'Purchased', plots: ['B-04'], value: 10080000, since: '1 month ago', lastContact: '2 days ago', visits: 3, enquiries: 1,
    comms: [{ kind: 'call', text: 'Installment 2 reminder call', when: '2 days ago' }, { kind: 'pay', text: 'Received ₹35.28 L installment', when: '2 days ago' }] },
  { id: 'CL-3003', name: 'Imran Khan', phone: '+91 90042 88210', email: 'imran.k@gmail.com', project: 'PRJ-SERAI', broker: 'BRK-03', agent: 'AGT-04', status: 'Purchased', plots: ['A-07'], value: 9540000, since: '2 months ago', lastContact: '3 weeks ago', visits: 2, enquiries: 1,
    comms: [{ kind: 'doc', text: 'Sale deed registered', when: '3 weeks ago' }, { kind: 'call', text: 'Possession formalities discussed', when: '3 weeks ago' }] },
  { id: 'CL-3004', name: 'Suresh Pillai', phone: '+91 99020 41200', email: 'suresh.p@gmail.com', project: 'PRJ-AVANA', broker: 'BRK-02', agent: 'AGT-07', status: 'Booked', plots: ['D-11'], value: 13720000, since: '1 week ago', lastContact: 'Yesterday', visits: 2, enquiries: 2,
    comms: [{ kind: 'msg', text: 'Sent KYC document checklist', when: 'Yesterday' }, { kind: 'visit', text: 'Second visit with family', when: '4 days ago' }] },
  { id: 'CL-3005', name: 'Tanvi Mehta', phone: '+91 98111 90021', email: 'tanvi.mehta@gmail.com', project: 'PRJ-NILAYA', broker: 'BRK-02', agent: 'AGT-07', status: 'Booked', plots: ['A-12'], value: 16280000, since: '4 days ago', lastContact: 'Yesterday', visits: 1, enquiries: 1,
    comms: [{ kind: 'pay', text: 'Token payment received ₹2.44 L', when: 'Yesterday' }, { kind: 'visit', text: 'Lakefront plot site visit', when: '3 days ago' }] },
  { id: 'CL-3006', name: 'Vikram Suri', phone: '+91 98765 21043', email: 'vikram.suri@gmail.com', project: 'PRJ-AVANA', broker: 'BRK-02', agent: 'AGT-07', status: 'Visited', plots: ['B-07'], value: 9000000, since: '3 days ago', lastContact: '2h ago', visits: 1, enquiries: 1,
    comms: [{ kind: 'note', text: 'Negotiating price on B-07', when: '2h ago' }, { kind: 'visit', text: 'Site visit completed, rated 4★', when: 'Yesterday' }] },
  { id: 'CL-3007', name: 'Lakshmi Venkat', phone: '+91 90088 41200', email: 'lakshmi.v@gmail.com', project: 'PRJ-ELDORA', broker: 'BRK-03', agent: 'AGT-09', status: 'Enquiry', plots: [], value: 14000000, since: '1 week ago', lastContact: '1 day ago', visits: 1, enquiries: 2,
    comms: [{ kind: 'call', text: 'Comparing A-09 vs A-11', when: '1 day ago' }, { kind: 'visit', text: 'Site visit done, rated 5★', when: '4 days ago' }] },
  { id: 'CL-3008', name: 'Mohammed Arif', phone: '+91 90042 33119', email: 'arif.m@gmail.com', project: 'PRJ-NILAYA', broker: 'BRK-02', agent: 'AGT-07', status: 'Following-up', plots: ['A-03'], value: 15000000, since: '6h ago', lastContact: '2h ago', visits: 0, enquiries: 1,
    comms: [{ kind: 'msg', text: 'Sent brochure & price list', when: '5h ago' }, { kind: 'note', text: 'Blocked A-03 with token', when: '2h ago' }] },
  { id: 'CL-3009', name: 'Anitha George', phone: '+91 97400 55012', email: 'anitha.g@gmail.com', project: 'PRJ-AVANA', broker: 'BRK-01', agent: 'AGT-07', status: 'Visited', plots: [], value: 8500000, since: '5 days ago', lastContact: '2 days ago', visits: 1, enquiries: 1,
    comms: [{ kind: 'visit', text: 'First site visit, interested in Phase 1', when: '2 days ago' }] },
  { id: 'CL-3010', name: 'Rahul Deshmukh', phone: '+91 99001 78820', email: 'rahul.d@gmail.com', project: 'PRJ-SERAI', broker: 'BRK-03', agent: 'AGT-04', status: 'Enquiry', plots: [], value: 10500000, since: '2 days ago', lastContact: '1 day ago', visits: 0, enquiries: 1,
    comms: [{ kind: 'call', text: 'Initial enquiry, scheduling visit', when: '1 day ago' }] },
];

function clientsForUser(userId) {
  if (!userId) return CLIENTS;
  return CLIENTS.filter(c => c.broker === userId || c.agent === userId);
}

// ---------- assignment / activity log ----------
const ASSIGN_LOG = [
  { kind: 'assign', actor: 'Aditya Verma', text: 'assigned', target: 'Fatima Sheikh → Nilaya Lakefront', when: '2 days ago' },
  { kind: 'project', actor: 'Aditya Verma', text: 'created project', target: 'Nilaya Lakefront · 84 plots', when: '3 weeks ago' },
  { kind: 'assign', actor: 'Aditya Verma', text: 'assigned', target: 'Karthik Iyer → Serai Highlands', when: '3 weeks ago' },
  { kind: 'plot', actor: 'Rajesh Menon', text: 'allocated plots', target: '12 plots · Avana Phase 2', when: '1 week ago' },
  { kind: 'update', actor: 'Aditya Verma', text: 'updated commission rule', target: 'Broker 2% → Eldora Greens', when: '5 days ago' },
  { kind: 'assign', actor: 'Aditya Verma', text: 'revoked access', target: 'Sunil Rao ✕ Eldora Greens', when: '1 week ago' },
  { kind: 'project', actor: 'Aditya Verma', text: 'uploaded document', target: 'RERA Certificate · Avana', when: '2 weeks ago' },
];

const CURRENT_USER = { Admin: { name: 'Aditya Verma', id: 'admin', role: 'System Admin' }, Broker: { name: 'Rajesh Menon', id: 'BRK-01', role: 'Broker' }, Agent: { name: 'Karthik Iyer', id: 'AGT-04', role: 'Agent' } };

Object.assign(window, {
  ASSIGNMENTS, assignedProjects, isAssigned, teamForProject, plotsForUser,
  PROJECT_META, CLIENTS, clientsForUser, ASSIGN_LOG, CURRENT_USER,
});
