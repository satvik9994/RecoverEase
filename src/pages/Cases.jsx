import { useState } from 'react';
import {
  Plus, Search, Filter, MoreHorizontal, Eye, Edit, Trash2,
  Download, ChevronDown, AlertTriangle, FileText
} from 'lucide-react';
import Header from '../components/Header';
import { cases, agents } from '../data/mockData';
import './Cases.css';

export default function Cases() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCase, setSelectedCase] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const formatCurrency = (amount) => `₹${amount.toLocaleString('en-IN')}`;

  const filteredCases = cases.filter(c => {
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || c.priority === priorityFilter;
    const matchesSearch = !searchQuery ||
      c.borrowerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.bankName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesPriority && matchesSearch;
  });

  const getStatusLabel = (status) => {
    const labels = { pending: 'Pending', in_progress: 'In Progress', resolved: 'Resolved', failed: 'Failed' };
    return labels[status] || status;
  };

  return (
    <div className="page">
      <Header title="Case Management" subtitle="Manage loan recovery cases" />
      <div className="page-content">
        {/* Toolbar */}
        <div className="cases-toolbar">
          <div className="toolbar-left">
            <div className="search-input-wrapper">
              <Search size={16} />
              <input
                type="text"
                className="form-input"
                placeholder="Search by name, ID, or bank..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{ width: 320 }}
              />
            </div>
            <select className="form-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ width: 160 }}>
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="failed">Failed</option>
            </select>
            <select className="form-select" value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)} style={{ width: 160 }}>
              <option value="all">All Priority</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <div className="toolbar-right">
            <button className="btn btn-secondary"><Download size={16} /> Export</button>
            <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
              <Plus size={16} /> Add Case
            </button>
          </div>
        </div>

        {/* Results count */}
        <div className="text-sm text-muted">
          Showing {filteredCases.length} of {cases.length} cases
        </div>

        {/* Cases Table */}
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Case ID</th>
                <th>Borrower</th>
                <th>Bank</th>
                <th>Loan Type</th>
                <th>Outstanding</th>
                <th>Recovered</th>
                <th>Agent</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Risk</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCases.map(c => (
                <tr key={c.id}>
                  <td>
                    <span className="font-medium text-primary" style={{ cursor: 'pointer' }} onClick={() => setSelectedCase(c)}>
                      {c.id}
                    </span>
                  </td>
                  <td>
                    <div>
                      <div className="text-sm font-medium">{c.borrowerName}</div>
                      <div className="text-xs text-muted">{c.borrowerPhone}</div>
                    </div>
                  </td>
                  <td className="text-sm">{c.bankName}</td>
                  <td className="text-sm">{c.loanType}</td>
                  <td className="font-medium">{formatCurrency(c.outstandingAmount)}</td>
                  <td className="text-success font-medium">{formatCurrency(c.recoveredAmount)}</td>
                  <td className="text-sm">{c.agentName}</td>
                  <td><span className={`badge badge-${c.priority}`}>{c.priority}</span></td>
                  <td><span className={`badge badge-${c.status}`}>{getStatusLabel(c.status)}</span></td>
                  <td>
                    <div className="risk-meter">
                      <div className="risk-bar">
                        <div className="risk-fill" style={{
                          width: `${c.riskScore}%`,
                          background: c.riskScore >= 80 ? '#ef4444' : c.riskScore >= 60 ? '#f59e0b' : c.riskScore >= 40 ? '#3b82f6' : '#10b981'
                        }} />
                      </div>
                      <span className="text-xs font-medium">{c.riskScore}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-ghost btn-sm" onClick={() => setSelectedCase(c)} title="View">
                        <Eye size={14} />
                      </button>
                      <button className="btn btn-ghost btn-sm" title="Edit">
                        <Edit size={14} />
                      </button>
                      <button className="btn btn-ghost btn-sm" title="Delete" style={{ color: 'var(--danger)' }}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Case Detail Modal */}
        {selectedCase && (
          <div className="modal-overlay" onClick={() => setSelectedCase(null)}>
            <div className="modal" style={{ maxWidth: 700 }} onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <h2 className="text-lg font-bold">Case Details — {selectedCase.id}</h2>
                  <span className={`badge badge-${selectedCase.status}`}>{getStatusLabel(selectedCase.status)}</span>
                </div>
                <button className="btn btn-ghost" onClick={() => setSelectedCase(null)}>✕</button>
              </div>
              <div className="modal-body">
                <div className="case-detail-grid">
                  <div className="case-detail-section">
                    <h4 className="text-sm font-semibold text-muted" style={{ marginBottom: '0.75rem' }}>Borrower Information</h4>
                    <div className="detail-row"><span>Name</span><span className="font-medium">{selectedCase.borrowerName}</span></div>
                    <div className="detail-row"><span>Phone</span><span>{selectedCase.borrowerPhone}</span></div>
                    <div className="detail-row"><span>Address</span><span>{selectedCase.address}</span></div>
                  </div>
                  <div className="case-detail-section">
                    <h4 className="text-sm font-semibold text-muted" style={{ marginBottom: '0.75rem' }}>Loan Details</h4>
                    <div className="detail-row"><span>Bank</span><span className="font-medium">{selectedCase.bankName}</span></div>
                    <div className="detail-row"><span>Loan Type</span><span>{selectedCase.loanType}</span></div>
                    <div className="detail-row"><span>Loan Amount</span><span className="font-bold">{formatCurrency(selectedCase.loanAmount)}</span></div>
                    <div className="detail-row"><span>Outstanding</span><span className="text-danger font-bold">{formatCurrency(selectedCase.outstandingAmount)}</span></div>
                    <div className="detail-row"><span>Recovered</span><span className="text-success font-bold">{formatCurrency(selectedCase.recoveredAmount)}</span></div>
                  </div>
                  <div className="case-detail-section">
                    <h4 className="text-sm font-semibold text-muted" style={{ marginBottom: '0.75rem' }}>Assignment</h4>
                    <div className="detail-row"><span>Agent</span><span className="font-medium">{selectedCase.agentName}</span></div>
                    <div className="detail-row"><span>Priority</span><span className={`badge badge-${selectedCase.priority}`}>{selectedCase.priority}</span></div>
                    <div className="detail-row"><span>Risk Score</span><span className="font-bold">{selectedCase.riskScore}/100</span></div>
                    <div className="detail-row"><span>Assigned</span><span>{selectedCase.assignedDate}</span></div>
                    <div className="detail-row"><span>Last Follow-up</span><span>{selectedCase.lastFollowUp || '—'}</span></div>
                    <div className="detail-row"><span>Next Follow-up</span><span>{selectedCase.nextFollowUp || '—'}</span></div>
                  </div>
                </div>
                <div className="case-detail-section" style={{ marginTop: '1.5rem' }}>
                  <h4 className="text-sm font-semibold text-muted" style={{ marginBottom: '0.5rem' }}>Notes</h4>
                  <p className="text-sm" style={{ background: 'var(--gray-50)', padding: '0.75rem', borderRadius: 'var(--radius-lg)' }}>
                    {selectedCase.notes}
                  </p>
                </div>
                <div style={{ marginTop: '1.5rem' }}>
                  <h4 className="text-sm font-semibold text-muted" style={{ marginBottom: '0.75rem' }}>Recovery Progress</h4>
                  <div className="progress-bar" style={{ height: 10 }}>
                    <div
                      className={`progress-fill ${selectedCase.status === 'resolved' ? 'green' : 'blue'}`}
                      style={{ width: `${(selectedCase.recoveredAmount / selectedCase.loanAmount) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between" style={{ marginTop: '0.5rem' }}>
                    <span className="text-xs text-muted">0%</span>
                    <span className="text-xs font-medium">{((selectedCase.recoveredAmount / selectedCase.loanAmount) * 100).toFixed(1)}% recovered</span>
                    <span className="text-xs text-muted">100%</span>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setSelectedCase(null)}>Close</button>
                <button className="btn btn-primary"><Edit size={16} /> Edit Case</button>
              </div>
            </div>
          </div>
        )}

        {/* Add Case Modal */}
        {showAddModal && (
          <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
            <div className="modal" style={{ maxWidth: 600 }} onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h2 className="text-lg font-bold">Add New Case</h2>
                <button className="btn btn-ghost" onClick={() => setShowAddModal(false)}>✕</button>
              </div>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Borrower Name</label>
                    <input type="text" className="form-input" placeholder="Enter borrower name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input type="text" className="form-input" placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Bank / Client</label>
                    <select className="form-select">
                      <option>Select Bank</option>
                      <option>State Bank of India</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                      <option>Bank of Baroda</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Loan Type</label>
                    <select className="form-select">
                      <option>Select Type</option>
                      <option>Personal Loan</option>
                      <option>Home Loan</option>
                      <option>Vehicle Loan</option>
                      <option>Business Loan</option>
                      <option>Gold Loan</option>
                      <option>Education Loan</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Loan Amount</label>
                    <input type="number" className="form-input" placeholder="₹0.00" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Outstanding Amount</label>
                    <input type="number" className="form-input" placeholder="₹0.00" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Assign Agent</label>
                    <select className="form-select">
                      <option>Select Agent</option>
                      {agents.filter(a => a.status === 'active').map(a => (
                        <option key={a.id} value={a.id}>{a.name} — {a.region}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Priority</label>
                    <select className="form-select">
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="critical">Critical</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label">Address</label>
                    <input type="text" className="form-input" placeholder="Enter borrower address" />
                  </div>
                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label">Notes</label>
                    <textarea className="form-input" rows={3} placeholder="Additional notes..." style={{ resize: 'vertical' }} />
                  </div>
                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label">Attach Documents</label>
                    <div className="file-upload-area">
                      <FileText size={24} className="text-muted" />
                      <p className="text-sm text-muted">Drag & drop files or click to browse</p>
                      <p className="text-xs text-muted">PDF, JPG, PNG up to 10MB</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={() => setShowAddModal(false)}>Create Case</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
