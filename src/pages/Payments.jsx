import { useState } from 'react';
import { Search, Download, IndianRupee, CheckCircle2, Clock, Filter } from 'lucide-react';
import Header from '../components/Header';
import { payments, cases } from '../data/mockData';
import './Payments.css';

export default function Payments() {
  const [methodFilter, setMethodFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const totalRecovered = payments.reduce((sum, p) => sum + p.amount, 0);
  const verifiedAmount = payments.filter(p => p.status === 'verified').reduce((sum, p) => sum + p.amount, 0);
  const pendingAmount = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);

  const filteredPayments = payments.filter(p => {
    const matchesMethod = methodFilter === 'all' || p.method === methodFilter;
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesMethod && matchesStatus;
  });

  const formatCurrency = (amount) => `₹${amount.toLocaleString('en-IN')}`;

  const methodColors = { NEFT: '#3b82f6', UPI: '#8b5cf6', RTGS: '#10b981', Cheque: '#f59e0b', Cash: '#6366f1' };

  return (
    <div className="page">
      <Header title="Payment Tracking" subtitle="Record and track recovered payments" />
      <div className="page-content">
        {/* Stats */}
        <div className="grid-4" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="stat-card">
            <div className="stat-icon green"><IndianRupee size={22} /></div>
            <div className="stat-content">
              <span className="stat-label">Total Collected</span>
              <span className="stat-value">{formatCurrency(totalRecovered)}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue"><CheckCircle2 size={22} /></div>
            <div className="stat-content">
              <span className="stat-label">Verified Payments</span>
              <span className="stat-value">{formatCurrency(verifiedAmount)}</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon amber"><Clock size={22} /></div>
            <div className="stat-content">
              <span className="stat-label">Pending Verification</span>
              <span className="stat-value">{formatCurrency(pendingAmount)}</span>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="cases-toolbar">
          <div className="toolbar-left">
            <select className="form-select" value={methodFilter} onChange={e => setMethodFilter(e.target.value)} style={{ width: 150 }}>
              <option value="all">All Methods</option>
              <option value="NEFT">NEFT</option>
              <option value="UPI">UPI</option>
              <option value="RTGS">RTGS</option>
              <option value="Cheque">Cheque</option>
              <option value="Cash">Cash</option>
            </select>
            <select className="form-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ width: 150 }}>
              <option value="all">All Status</option>
              <option value="verified">Verified</option>
              <option value="pending">Pending</option>
            </select>
          </div>
          <div className="toolbar-right">
            <button className="btn btn-secondary"><Download size={16} /> Export PDF</button>
            <button className="btn btn-secondary"><Download size={16} /> Export Excel</button>
            <button className="btn btn-primary"><IndianRupee size={16} /> Record Payment</button>
          </div>
        </div>

        {/* Table */}
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Payment ID</th>
                <th>Case</th>
                <th>Borrower</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Transaction ID</th>
                <th>Date</th>
                <th>Received By</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map(p => (
                <tr key={p.id}>
                  <td className="font-medium">{p.id}</td>
                  <td className="text-primary font-medium">{p.caseId}</td>
                  <td>{p.borrowerName}</td>
                  <td className="font-bold">{formatCurrency(p.amount)}</td>
                  <td>
                    <span className="method-badge" style={{ background: `${methodColors[p.method]}15`, color: methodColors[p.method] }}>
                      {p.method}
                    </span>
                  </td>
                  <td><code className="text-xs" style={{ background: 'var(--gray-100)', padding: '2px 6px', borderRadius: 4 }}>{p.transactionId}</code></td>
                  <td className="text-sm">{p.date}</td>
                  <td className="text-sm">{p.receivedBy}</td>
                  <td><span className={`badge badge-${p.status}`}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Payment Gateway Cards */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Payment Gateway Integration</h3>
            <span className="badge badge-in_progress">Coming Soon</span>
          </div>
          <div className="gateway-grid">
            {['Razorpay', 'PayU', 'Cashfree', 'PhonePe Business'].map(gw => (
              <div key={gw} className="gateway-card">
                <div className="gateway-icon">{gw.charAt(0)}</div>
                <div>
                  <div className="text-sm font-semibold">{gw}</div>
                  <div className="text-xs text-muted">Integration Ready</div>
                </div>
                <button className="btn btn-secondary btn-sm">Configure</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
