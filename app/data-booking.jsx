// data-booking.jsx — payment ledger, booking scope, KYC, pending registrations
// Loads after data-team.jsx. Exposes to window.

// mark all team members Active by default
AGENTS.forEach(a => { if (!a.status) a.status = 'Active'; });

// ---------- KYC / onboarding profile per member ----------
const AGENT_KYC = {
  'BRK-01': { address: '12-4-87, Banjara Hills, Hyderabad 500034', pan: 'AFZPM1234K', aadhaar: '•••• •••• 4421', bank: 'HDFC Bank · ••••7781', ifsc: 'HDFC0001245', commission: 2, joined: '14 Jan 2025' },
  'BRK-02': { address: '88 Indiranagar 2nd Stage, Bengaluru 560038', pan: 'BKLPS5521M', aadhaar: '•••• •••• 9012', bank: 'ICICI Bank · ••••3340', ifsc: 'ICIC0000456', commission: 2, joined: '02 Mar 2025' },
  'BRK-03': { address: '4-1-22 Kukatpally, Hyderabad 500072', pan: 'CKRPA8841L', aadhaar: '•••• •••• 1180', bank: 'Axis Bank · ••••2210', ifsc: 'UTIB0000789', commission: 2, joined: '20 Nov 2024' },
  'AGT-04': { address: '23 Aundh Road, Pune 411007', pan: 'DKIPI3310J', aadhaar: '•••• •••• 7765', bank: 'SBI · ••••5512', ifsc: 'SBIN0004521', commission: 0.5, joined: '23 Nov 2024' },
  'AGT-07': { address: '56 Whitefield Main Rd, Bengaluru 560066', pan: 'EBNPB2290N', aadhaar: '•••• •••• 3398', bank: 'Kotak · ••••8890', ifsc: 'KKBK0000123', commission: 0.5, joined: '12 Mar 2025' },
  'AGT-09': { address: '9-2-14 Secunderabad, Hyderabad 500003', pan: 'FSRPR1102P', aadhaar: '•••• •••• 5567', bank: 'HDFC Bank · ••••1123', ifsc: 'HDFC0002211', commission: 0.5, joined: '14 Jan 2025' },
};
function kyc(id) { return AGENT_KYC[id] || { address: '—', pan: '—', aadhaar: '—', bank: '—', ifsc: '—', commission: 0.5, joined: '—' }; }

// ---------- pending broker/agent registrations awaiting approval ----------
const PENDING_REG = [
  { id: 'REG-31', name: 'Pooja Hegde', role: 'Agent', phone: '+91 90080 22119', email: 'pooja.h@gmail.com', region: 'Bengaluru', address: '14 Koramangala, Bengaluru', pan: 'GHJPH9921Q', bank: 'HDFC · ••••4412', applied: '2 days ago', docs: 'PAN, Aadhaar, Bank Proof' },
  { id: 'REG-32', name: 'Arjun Nair', role: 'Broker', phone: '+91 98765 33410', email: 'arjun.nair@gmail.com', region: 'Hyderabad', address: '7-1-9 Ameerpet, Hyderabad', pan: 'HKLPN1180R', bank: 'ICICI · ••••9923', applied: '4 days ago', docs: 'PAN, Aadhaar, Bank Proof, GST' },
];

// ---------- payment ledger per booking ----------
function paymentLedger(b) {
  const v = b.value;
  const plan = [
    { label: 'Token Payment', pct: 2, mode: 'UPI' },
    { label: 'Advance Payment', pct: 8, mode: 'NEFT' },
    { label: 'Installment 1', pct: 30, mode: 'NEFT' },
    { label: 'Installment 2', pct: 30, mode: 'Cheque' },
    { label: 'Final + Registration', pct: 30, mode: 'NEFT' },
  ];
  const dates = ['08 May 2026', '12 May 2026', '24 May 2026', '12 Jun 2026', '28 Jun 2026'];
  let cum = 0;
  const rows = plan.map((p, i) => {
    cum += p.pct / 100;
    const paid = b.paid >= cum - 1e-6;
    const due = !paid && (b.paid >= cum - p.pct / 100 - 1e-6);
    return { ...p, amount: Math.round(v * p.pct / 100), paid, due,
      receipt: paid ? 'RCP-' + b.id.replace('BKG-', '') + '-' + (i + 1) : null,
      ref: paid ? (p.mode === 'UPI' ? 'UPI/' : p.mode === 'Cheque' ? 'CHQ/' : 'NEFT/') + Math.floor(100000 + Math.random() * 899999) : null,
      date: paid ? dates[i] : (due ? 'Due now' : 'Scheduled') };
  });
  const paidAmt = Math.round(v * b.paid);
  return { rows, paidAmt, outstanding: v - paidAmt, total: v };
}

function bookingsForUser(userId) {
  if (!userId) return BOOKINGS;
  return BOOKINGS.filter(b => b.broker === userId || b.agent === userId);
}

// ---------- audit trail (combined log for reports) ----------
const AUDIT_TRAIL = [
  { kind: 'book', actor: 'Fatima Sheikh', action: 'Booking submitted', ref: 'BKG-2046 · Nilaya A-12', amount: 16280000, when: '32 min ago' },
  { kind: 'pay', actor: 'System', action: 'Payment received', ref: 'Token · Tanvi Mehta', amount: 244200, when: '1h ago' },
  { kind: 'block', actor: 'Karthik Iyer', action: 'Plot blocked', ref: 'Nilaya A-03', amount: 222000, when: '2h ago' },
  { kind: 'commission', actor: 'Aditya Verma', action: 'Commission approved', ref: 'COM-902 · R. Menon', amount: 201600, when: '6h ago' },
  { kind: 'assign', actor: 'Aditya Verma', action: 'Project assigned', ref: 'F. Sheikh → Nilaya', amount: null, when: '2 days ago' },
  { kind: 'pay', actor: 'System', action: 'Installment cleared', ref: 'Geeta Sharma · Inst 1', amount: 3528000, when: '2 days ago' },
  { kind: 'book', actor: 'Karthik Iyer', action: 'Booking confirmed', ref: 'BKG-2041 · Serai C-03', amount: 11400000, when: '5 days ago' },
  { kind: 'sold', actor: 'Admin', action: 'Plot marked sold', ref: 'Serai A-07 · registered', amount: 9540000, when: '3 weeks ago' },
];

Object.assign(window, { AGENT_KYC, kyc, PENDING_REG, paymentLedger, bookingsForUser, AUDIT_TRAIL });
