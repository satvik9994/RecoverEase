// Mock Data for RecoverEase - Bank Recovery Agency Management System

export const agents = [
  { id: 'AGT001', name: 'Rajesh Kumar', phone: '+91 98765 43210', email: 'rajesh.k@recovease.in', region: 'Mumbai West', status: 'active', casesAssigned: 24, casesResolved: 18, performanceScore: 87, avatar: 'RK', lat: 19.0760, lng: 72.8777, lastSeen: '2 mins ago' },
  { id: 'AGT002', name: 'Priya Sharma', phone: '+91 87654 32109', email: 'priya.s@recovease.in', region: 'Delhi NCR', status: 'active', casesAssigned: 31, casesResolved: 27, performanceScore: 94, avatar: 'PS', lat: 28.7041, lng: 77.1025, lastSeen: '5 mins ago' },
  { id: 'AGT003', name: 'Arun Mehta', phone: '+91 76543 21098', email: 'arun.m@recovease.in', region: 'Pune', status: 'active', casesAssigned: 19, casesResolved: 14, performanceScore: 78, avatar: 'AM', lat: 18.5204, lng: 73.8567, lastSeen: '12 mins ago' },
  { id: 'AGT004', name: 'Sneha Patel', phone: '+91 65432 10987', email: 'sneha.p@recovease.in', region: 'Ahmedabad', status: 'inactive', casesAssigned: 15, casesResolved: 11, performanceScore: 72, avatar: 'SP', lat: 23.0225, lng: 72.5714, lastSeen: '1 hr ago' },
  { id: 'AGT005', name: 'Vikram Singh', phone: '+91 54321 09876', email: 'vikram.s@recovease.in', region: 'Bangalore', status: 'active', casesAssigned: 28, casesResolved: 23, performanceScore: 91, avatar: 'VS', lat: 12.9716, lng: 77.5946, lastSeen: '3 mins ago' },
  { id: 'AGT006', name: 'Anita Desai', phone: '+91 43210 98765', email: 'anita.d@recovease.in', region: 'Chennai', status: 'active', casesAssigned: 22, casesResolved: 19, performanceScore: 89, avatar: 'AD', lat: 13.0827, lng: 80.2707, lastSeen: '8 mins ago' },
  { id: 'AGT007', name: 'Deepak Joshi', phone: '+91 32109 87654', email: 'deepak.j@recovease.in', region: 'Hyderabad', status: 'active', casesAssigned: 17, casesResolved: 12, performanceScore: 74, avatar: 'DJ', lat: 17.3850, lng: 78.4867, lastSeen: '15 mins ago' },
  { id: 'AGT008', name: 'Kavita Rao', phone: '+91 21098 76543', email: 'kavita.r@recovease.in', region: 'Kolkata', status: 'active', casesAssigned: 20, casesResolved: 16, performanceScore: 82, avatar: 'KR', lat: 22.5726, lng: 88.3639, lastSeen: '6 mins ago' },
];

export const cases = [
  { id: 'REC-2024-001', borrowerName: 'Suresh Gupta', borrowerPhone: '+91 99887 76655', loanType: 'Personal Loan', loanAmount: 450000, outstandingAmount: 320000, recoveredAmount: 130000, bankName: 'State Bank of India', agentId: 'AGT001', agentName: 'Rajesh Kumar', status: 'in_progress', priority: 'high', assignedDate: '2024-01-15', lastFollowUp: '2024-03-28', nextFollowUp: '2024-04-05', address: '42, MG Road, Andheri West, Mumbai - 400058', riskScore: 72, notes: 'Borrower agreed to partial payment. Follow up required.' },
  { id: 'REC-2024-002', borrowerName: 'Meena Devi', borrowerPhone: '+91 88776 65544', loanType: 'Home Loan', loanAmount: 2500000, outstandingAmount: 1800000, recoveredAmount: 700000, bankName: 'HDFC Bank', agentId: 'AGT002', agentName: 'Priya Sharma', status: 'in_progress', priority: 'high', assignedDate: '2024-01-20', lastFollowUp: '2024-03-30', nextFollowUp: '2024-04-06', address: '18, Rajouri Garden, New Delhi - 110027', riskScore: 65, notes: 'Property valuation pending. Borrower cooperative.' },
  { id: 'REC-2024-003', borrowerName: 'Prakash Reddy', borrowerPhone: '+91 77665 54433', loanType: 'Vehicle Loan', loanAmount: 800000, outstandingAmount: 0, recoveredAmount: 800000, bankName: 'ICICI Bank', agentId: 'AGT005', agentName: 'Vikram Singh', status: 'resolved', priority: 'medium', assignedDate: '2023-11-10', lastFollowUp: '2024-02-15', nextFollowUp: null, address: '7, Koramangala, Bangalore - 560034', riskScore: 15, notes: 'Full recovery completed. Case closed.' },
  { id: 'REC-2024-004', borrowerName: 'Anjali Nair', borrowerPhone: '+91 66554 43322', loanType: 'Business Loan', loanAmount: 1500000, outstandingAmount: 1500000, recoveredAmount: 0, bankName: 'Bank of Baroda', agentId: 'AGT003', agentName: 'Arun Mehta', status: 'pending', priority: 'critical', assignedDate: '2024-03-01', lastFollowUp: null, nextFollowUp: '2024-04-02', address: '23, FC Road, Pune - 411004', riskScore: 92, notes: 'Borrower unreachable. Escalation required.' },
  { id: 'REC-2024-005', borrowerName: 'Ramesh Yadav', borrowerPhone: '+91 55443 32211', loanType: 'Gold Loan', loanAmount: 300000, outstandingAmount: 120000, recoveredAmount: 180000, bankName: 'Punjab National Bank', agentId: 'AGT006', agentName: 'Anita Desai', status: 'in_progress', priority: 'low', assignedDate: '2024-02-10', lastFollowUp: '2024-03-25', nextFollowUp: '2024-04-08', address: '56, T Nagar, Chennai - 600017', riskScore: 38, notes: 'Regular partial payments being made.' },
  { id: 'REC-2024-006', borrowerName: 'Fatima Sheikh', borrowerPhone: '+91 44332 21100', loanType: 'Education Loan', loanAmount: 600000, outstandingAmount: 450000, recoveredAmount: 150000, bankName: 'Canara Bank', agentId: 'AGT002', agentName: 'Priya Sharma', status: 'in_progress', priority: 'medium', assignedDate: '2024-01-25', lastFollowUp: '2024-03-29', nextFollowUp: '2024-04-07', address: '89, Lajpat Nagar, New Delhi - 110024', riskScore: 55, notes: 'Employment verification in progress.' },
  { id: 'REC-2024-007', borrowerName: 'Arjun Malhotra', borrowerPhone: '+91 33221 10099', loanType: 'Personal Loan', loanAmount: 350000, outstandingAmount: 350000, recoveredAmount: 0, bankName: 'Axis Bank', agentId: 'AGT007', agentName: 'Deepak Joshi', status: 'failed', priority: 'high', assignedDate: '2023-10-05', lastFollowUp: '2024-03-10', nextFollowUp: null, address: '34, Banjara Hills, Hyderabad - 500034', riskScore: 95, notes: 'Legal proceedings initiated. Borrower absconding.' },
  { id: 'REC-2024-008', borrowerName: 'Lakshmi Iyer', borrowerPhone: '+91 22110 09988', loanType: 'Home Loan', loanAmount: 3500000, outstandingAmount: 2000000, recoveredAmount: 1500000, bankName: 'Union Bank', agentId: 'AGT008', agentName: 'Kavita Rao', status: 'in_progress', priority: 'medium', assignedDate: '2023-12-15', lastFollowUp: '2024-03-27', nextFollowUp: '2024-04-04', address: '12, Salt Lake, Kolkata - 700091', riskScore: 42, notes: 'Restructuring proposal under review.' },
  { id: 'REC-2024-009', borrowerName: 'Vijay Chauhan', borrowerPhone: '+91 11009 98877', loanType: 'Vehicle Loan', loanAmount: 550000, outstandingAmount: 280000, recoveredAmount: 270000, bankName: 'State Bank of India', agentId: 'AGT001', agentName: 'Rajesh Kumar', status: 'in_progress', priority: 'medium', assignedDate: '2024-02-05', lastFollowUp: '2024-03-31', nextFollowUp: '2024-04-09', address: '67, Bandra East, Mumbai - 400051', riskScore: 48, notes: 'Monthly installments resumed.' },
  { id: 'REC-2024-010', borrowerName: 'Neha Kapoor', borrowerPhone: '+91 99008 87766', loanType: 'Business Loan', loanAmount: 2000000, outstandingAmount: 750000, recoveredAmount: 1250000, bankName: 'HDFC Bank', agentId: 'AGT005', agentName: 'Vikram Singh', status: 'in_progress', priority: 'low', assignedDate: '2023-09-20', lastFollowUp: '2024-03-28', nextFollowUp: '2024-04-10', address: '45, MG Road, Bangalore - 560001', riskScore: 25, notes: 'Business recovering. Payment plan on track.' },
  { id: 'REC-2024-011', borrowerName: 'Mohammad Raza', borrowerPhone: '+91 88997 76655', loanType: 'Personal Loan', loanAmount: 200000, outstandingAmount: 0, recoveredAmount: 200000, bankName: 'ICICI Bank', agentId: 'AGT006', agentName: 'Anita Desai', status: 'resolved', priority: 'low', assignedDate: '2023-12-01', lastFollowUp: '2024-02-20', nextFollowUp: null, address: '91, Anna Nagar, Chennai - 600040', riskScore: 10, notes: 'Settled in full. Excellent cooperation.' },
  { id: 'REC-2024-012', borrowerName: 'Pooja Agarwal', borrowerPhone: '+91 77886 65544', loanType: 'Gold Loan', loanAmount: 500000, outstandingAmount: 500000, recoveredAmount: 0, bankName: 'Bank of India', agentId: 'AGT004', agentName: 'Sneha Patel', status: 'pending', priority: 'high', assignedDate: '2024-03-15', lastFollowUp: null, nextFollowUp: '2024-04-01', address: '15, CG Road, Ahmedabad - 380006', riskScore: 78, notes: 'New assignment. Initial contact pending.' },
];

export const payments = [
  { id: 'PAY-001', caseId: 'REC-2024-001', borrowerName: 'Suresh Gupta', amount: 50000, method: 'NEFT', transactionId: 'NEFT20240315001', date: '2024-03-15', status: 'verified', receivedBy: 'Rajesh Kumar' },
  { id: 'PAY-002', caseId: 'REC-2024-001', borrowerName: 'Suresh Gupta', amount: 80000, method: 'UPI', transactionId: 'UPI20240328002', date: '2024-03-28', status: 'verified', receivedBy: 'Rajesh Kumar' },
  { id: 'PAY-003', caseId: 'REC-2024-002', borrowerName: 'Meena Devi', amount: 200000, method: 'Cheque', transactionId: 'CHQ20240120001', date: '2024-01-20', status: 'verified', receivedBy: 'Priya Sharma' },
  { id: 'PAY-004', caseId: 'REC-2024-002', borrowerName: 'Meena Devi', amount: 500000, method: 'RTGS', transactionId: 'RTGS20240310001', date: '2024-03-10', status: 'verified', receivedBy: 'Priya Sharma' },
  { id: 'PAY-005', caseId: 'REC-2024-003', borrowerName: 'Prakash Reddy', amount: 300000, method: 'NEFT', transactionId: 'NEFT20231215001', date: '2023-12-15', status: 'verified', receivedBy: 'Vikram Singh' },
  { id: 'PAY-006', caseId: 'REC-2024-003', borrowerName: 'Prakash Reddy', amount: 500000, method: 'RTGS', transactionId: 'RTGS20240215001', date: '2024-02-15', status: 'verified', receivedBy: 'Vikram Singh' },
  { id: 'PAY-007', caseId: 'REC-2024-005', borrowerName: 'Ramesh Yadav', amount: 60000, method: 'UPI', transactionId: 'UPI20240225001', date: '2024-02-25', status: 'verified', receivedBy: 'Anita Desai' },
  { id: 'PAY-008', caseId: 'REC-2024-005', borrowerName: 'Ramesh Yadav', amount: 60000, method: 'Cash', transactionId: 'CASH20240315001', date: '2024-03-15', status: 'pending', receivedBy: 'Anita Desai' },
  { id: 'PAY-009', caseId: 'REC-2024-005', borrowerName: 'Ramesh Yadav', amount: 60000, method: 'UPI', transactionId: 'UPI20240325001', date: '2024-03-25', status: 'verified', receivedBy: 'Anita Desai' },
  { id: 'PAY-010', caseId: 'REC-2024-006', borrowerName: 'Fatima Sheikh', amount: 150000, method: 'NEFT', transactionId: 'NEFT20240225001', date: '2024-02-25', status: 'verified', receivedBy: 'Priya Sharma' },
  { id: 'PAY-011', caseId: 'REC-2024-008', borrowerName: 'Lakshmi Iyer', amount: 750000, method: 'RTGS', transactionId: 'RTGS20240115001', date: '2024-01-15', status: 'verified', receivedBy: 'Kavita Rao' },
  { id: 'PAY-012', caseId: 'REC-2024-008', borrowerName: 'Lakshmi Iyer', amount: 750000, method: 'RTGS', transactionId: 'RTGS20240315001', date: '2024-03-15', status: 'verified', receivedBy: 'Kavita Rao' },
  { id: 'PAY-013', caseId: 'REC-2024-009', borrowerName: 'Vijay Chauhan', amount: 90000, method: 'UPI', transactionId: 'UPI20240228001', date: '2024-02-28', status: 'verified', receivedBy: 'Rajesh Kumar' },
  { id: 'PAY-014', caseId: 'REC-2024-009', borrowerName: 'Vijay Chauhan', amount: 90000, method: 'NEFT', transactionId: 'NEFT20240331001', date: '2024-03-31', status: 'pending', receivedBy: 'Rajesh Kumar' },
  { id: 'PAY-015', caseId: 'REC-2024-010', borrowerName: 'Neha Kapoor', amount: 625000, method: 'RTGS', transactionId: 'RTGS20231120001', date: '2023-11-20', status: 'verified', receivedBy: 'Vikram Singh' },
  { id: 'PAY-016', caseId: 'REC-2024-010', borrowerName: 'Neha Kapoor', amount: 625000, method: 'RTGS', transactionId: 'RTGS20240220001', date: '2024-02-20', status: 'verified', receivedBy: 'Vikram Singh' },
  { id: 'PAY-017', caseId: 'REC-2024-011', borrowerName: 'Mohammad Raza', amount: 200000, method: 'NEFT', transactionId: 'NEFT20240220001', date: '2024-02-20', status: 'verified', receivedBy: 'Anita Desai' },
];

export const notifications = [
  { id: 1, type: 'assignment', message: 'New case REC-2024-012 assigned to Sneha Patel', time: '10 min ago', read: false },
  { id: 2, type: 'payment', message: 'Payment of ₹90,000 received for REC-2024-009', time: '25 min ago', read: false },
  { id: 3, type: 'alert', message: 'Follow-up overdue for REC-2024-004 - Anjali Nair', time: '1 hr ago', read: false },
  { id: 4, type: 'sms', message: 'SMS reminder sent to Suresh Gupta for REC-2024-001', time: '2 hrs ago', read: true },
  { id: 5, type: 'resolved', message: 'Case REC-2024-011 marked as Resolved by Anita Desai', time: '3 hrs ago', read: true },
  { id: 6, type: 'alert', message: 'Risk score updated: Arjun Malhotra now at 95 (Critical)', time: '4 hrs ago', read: true },
  { id: 7, type: 'whatsapp', message: 'WhatsApp reminder sent to Meena Devi for REC-2024-002', time: '5 hrs ago', read: true },
  { id: 8, type: 'payment', message: 'Payment of ₹750,000 verified for REC-2024-008', time: '6 hrs ago', read: true },
];

export const activityLogs = [
  { id: 1, agentId: 'AGT001', agentName: 'Rajesh Kumar', action: 'Field Visit', caseId: 'REC-2024-001', location: 'Andheri West, Mumbai', time: '09:30 AM', date: '2024-03-31', notes: 'Met borrower at residence. Partial payment collected.' },
  { id: 2, agentId: 'AGT002', agentName: 'Priya Sharma', action: 'Phone Call', caseId: 'REC-2024-002', location: 'Office', time: '10:15 AM', date: '2024-03-31', notes: 'Discussed restructuring options with borrower.' },
  { id: 3, agentId: 'AGT005', agentName: 'Vikram Singh', action: 'Document Collection', caseId: 'REC-2024-010', location: 'MG Road, Bangalore', time: '11:00 AM', date: '2024-03-31', notes: 'Collected income proof and bank statements.' },
  { id: 4, agentId: 'AGT006', agentName: 'Anita Desai', action: 'Payment Collection', caseId: 'REC-2024-005', location: 'T Nagar, Chennai', time: '11:45 AM', date: '2024-03-31', notes: 'Monthly installment collected via UPI.' },
  { id: 5, agentId: 'AGT001', agentName: 'Rajesh Kumar', action: 'Field Visit', caseId: 'REC-2024-009', location: 'Bandra East, Mumbai', time: '02:00 PM', date: '2024-03-31', notes: 'Follow-up visit. Borrower committed to next payment.' },
  { id: 6, agentId: 'AGT008', agentName: 'Kavita Rao', action: 'Legal Notice', caseId: 'REC-2024-008', location: 'Office', time: '03:30 PM', date: '2024-03-31', notes: 'Prepared and sent legal notice for overdue amount.' },
  { id: 7, agentId: 'AGT007', agentName: 'Deepak Joshi', action: 'Address Verification', caseId: 'REC-2024-007', location: 'Banjara Hills, Hyderabad', time: '04:00 PM', date: '2024-03-31', notes: 'Address verified. Borrower not found at location.' },
  { id: 8, agentId: 'AGT003', agentName: 'Arun Mehta', action: 'Phone Call', caseId: 'REC-2024-004', location: 'Office', time: '04:30 PM', date: '2024-03-31', notes: 'Multiple attempts failed. Number unreachable.' },
];

export const monthlyRecoveryData = {
  labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
  datasets: [
    {
      label: 'Recovered (₹ Lakhs)',
      data: [12.5, 18.2, 22.8, 28.5, 31.2, 38.9],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true,
      tension: 0.4,
    },
    {
      label: 'Target (₹ Lakhs)',
      data: [20, 25, 30, 30, 35, 40],
      borderColor: '#94a3b8',
      backgroundColor: 'transparent',
      borderDash: [5, 5],
      tension: 0.4,
    },
  ],
};

export const caseStatusData = {
  labels: ['Pending', 'In Progress', 'Resolved', 'Failed'],
  datasets: [
    {
      data: [2, 6, 3, 1],
      backgroundColor: ['#f59e0b', '#3b82f6', '#10b981', '#ef4444'],
      borderWidth: 0,
      hoverOffset: 8,
    },
  ],
};

export const loanTypeData = {
  labels: ['Personal', 'Home', 'Vehicle', 'Business', 'Gold', 'Education'],
  datasets: [
    {
      label: 'Cases by Loan Type',
      data: [3, 2, 2, 2, 2, 1],
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(139, 92, 246, 0.8)',
        'rgba(236, 72, 153, 0.8)',
        'rgba(20, 184, 166, 0.8)',
      ],
      borderRadius: 6,
    },
  ],
};

export const agentPerformanceData = {
  labels: agents.filter(a => a.status === 'active').map(a => a.name.split(' ')[0]),
  datasets: [
    {
      label: 'Resolved',
      data: [18, 27, 14, 23, 19, 12, 16],
      backgroundColor: 'rgba(16, 185, 129, 0.8)',
      borderRadius: 6,
    },
    {
      label: 'Pending',
      data: [6, 4, 5, 5, 3, 5, 4],
      backgroundColor: 'rgba(245, 158, 11, 0.8)',
      borderRadius: 6,
    },
  ],
};

export const bankClients = [
  { id: 'BNK001', name: 'State Bank of India', totalCases: 45, activeCases: 12, recoveredAmount: 15200000, pendingAmount: 8500000, contractStart: '2023-04-01', contactPerson: 'Mr. Raghav Sinha' },
  { id: 'BNK002', name: 'HDFC Bank', totalCases: 38, activeCases: 8, recoveredAmount: 22800000, pendingAmount: 6200000, contractStart: '2023-06-15', contactPerson: 'Ms. Deepa Menon' },
  { id: 'BNK003', name: 'ICICI Bank', totalCases: 32, activeCases: 6, recoveredAmount: 18500000, pendingAmount: 4800000, contractStart: '2023-03-01', contactPerson: 'Mr. Sanjay Verma' },
  { id: 'BNK004', name: 'Axis Bank', totalCases: 25, activeCases: 9, recoveredAmount: 9800000, pendingAmount: 7200000, contractStart: '2023-08-01', contactPerson: 'Ms. Ritu Kapoor' },
  { id: 'BNK005', name: 'Punjab National Bank', totalCases: 20, activeCases: 5, recoveredAmount: 7500000, pendingAmount: 3800000, contractStart: '2023-09-15', contactPerson: 'Mr. Harpreet Gill' },
  { id: 'BNK006', name: 'Bank of Baroda', totalCases: 18, activeCases: 7, recoveredAmount: 6200000, pendingAmount: 5100000, contractStart: '2023-11-01', contactPerson: 'Mr. Ajay Pandey' },
];

export const pricingPlans = [
  {
    name: 'Starter',
    price: '₹9,999',
    period: '/month',
    description: 'For small agencies getting started',
    features: ['Up to 50 active cases', '3 recovery agents', 'Basic reporting', 'Email support', 'SMS notifications'],
    cta: 'Start Free Trial',
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '₹24,999',
    period: '/month',
    description: 'For growing agencies',
    features: ['Up to 200 active cases', '10 recovery agents', 'Advanced analytics', 'GPS tracking', 'WhatsApp integration', 'Priority support', 'AI risk scoring'],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large-scale operations',
    features: ['Unlimited cases', 'Unlimited agents', 'Custom integrations', 'Dedicated account manager', 'SLA guarantee', 'On-premise deployment', 'Custom AI models', 'White-label option'],
    cta: 'Contact Sales',
    highlighted: false,
  },
];
