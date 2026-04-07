import { useState } from 'react';
import { Search, Plus, Phone, Mail, MapPin, Star, BarChart3, Eye } from 'lucide-react';
import Header from '../components/Header';
import { agents, cases, activityLogs } from '../data/mockData';
import './Agents.css';

export default function Agents() {
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [viewMode, setViewMode] = useState('grid');

  const getAgentCases = (agentId) => cases.filter(c => c.agentId === agentId);
  const getAgentLogs = (agentId) => activityLogs.filter(l => l.agentId === agentId);

  const agentColors = [
    'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    'linear-gradient(135deg, #06b6d4, #0891b2)',
    'linear-gradient(135deg, #10b981, #059669)',
    'linear-gradient(135deg, #f59e0b, #d97706)',
    'linear-gradient(135deg, #ec4899, #db2777)',
    'linear-gradient(135deg, #6366f1, #4f46e5)',
    'linear-gradient(135deg, #14b8a6, #0d9488)',
  ];

  return (
    <div className="page">
      <Header title="Agent Management" subtitle="Track and manage recovery agents" />
      <div className="page-content">
        <div className="cases-toolbar">
          <div className="toolbar-left">
            <div className="search-input-wrapper">
              <Search size={16} />
              <input type="text" className="form-input" placeholder="Search agents..." style={{ width: 280 }} />
            </div>
            <div className="view-toggle">
              <button className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')}>Grid</button>
              <button className={`view-btn ${viewMode === 'table' ? 'active' : ''}`} onClick={() => setViewMode('table')}>Table</button>
            </div>
          </div>
          <button className="btn btn-primary"><Plus size={16} /> Add Agent</button>
        </div>

        {/* Agent Cards Grid */}
        {viewMode === 'grid' ? (
          <div className="agents-grid">
            {agents.map((agent, i) => (
              <div key={agent.id} className="agent-card card" onClick={() => setSelectedAgent(agent)}>
                <div className="agent-card-header">
                  <div className="avatar avatar-lg" style={{ background: agentColors[i % agentColors.length] }}>
                    {agent.avatar}
                  </div>
                  <span className={`badge badge-${agent.status}`}>{agent.status}</span>
                </div>
                <h3 className="text-base font-semibold" style={{ marginTop: 'var(--space-4)' }}>{agent.name}</h3>
                <p className="text-sm text-muted">{agent.id}</p>
                
                <div className="agent-info-row">
                  <div className="flex items-center gap-2 text-sm text-muted">
                    <MapPin size={14} /> {agent.region}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted">
                    <Phone size={14} /> {agent.phone}
                  </div>
                </div>

                <div className="agent-stats-row">
                  <div className="agent-stat">
                    <span className="agent-stat-value">{agent.casesAssigned}</span>
                    <span className="agent-stat-label">Assigned</span>
                  </div>
                  <div className="agent-stat">
                    <span className="agent-stat-value text-success">{agent.casesResolved}</span>
                    <span className="agent-stat-label">Resolved</span>
                  </div>
                  <div className="agent-stat">
                    <span className="agent-stat-value">{agent.performanceScore}</span>
                    <span className="agent-stat-label">Score</span>
                  </div>
                </div>

                <div style={{ marginTop: 'var(--space-4)' }}>
                  <div className="flex justify-between text-xs" style={{ marginBottom: '4px' }}>
                    <span className="text-muted">Performance</span>
                    <span className="font-semibold">{agent.performanceScore}%</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className={`progress-fill ${agent.performanceScore >= 90 ? 'green' : agent.performanceScore >= 75 ? 'blue' : 'amber'}`}
                      style={{ width: `${agent.performanceScore}%` }}
                    />
                  </div>
                </div>

                <div className="agent-card-footer">
                  <span className="text-xs text-muted">Last seen: {agent.lastSeen}</span>
                  <button className="btn btn-ghost btn-sm"><Eye size={14} /> View</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Agent</th>
                  <th>Region</th>
                  <th>Phone</th>
                  <th>Cases Assigned</th>
                  <th>Cases Resolved</th>
                  <th>Performance</th>
                  <th>Status</th>
                  <th>Last Seen</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {agents.map((agent, i) => (
                  <tr key={agent.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar avatar-sm" style={{ background: agentColors[i % agentColors.length] }}>{agent.avatar}</div>
                        <div>
                          <div className="text-sm font-medium">{agent.name}</div>
                          <div className="text-xs text-muted">{agent.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-sm">{agent.region}</td>
                    <td className="text-sm">{agent.phone}</td>
                    <td className="font-medium">{agent.casesAssigned}</td>
                    <td className="text-success font-medium">{agent.casesResolved}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="progress-bar" style={{ width: 60 }}>
                          <div className={`progress-fill ${agent.performanceScore >= 90 ? 'green' : agent.performanceScore >= 75 ? 'blue' : 'amber'}`} style={{ width: `${agent.performanceScore}%` }} />
                        </div>
                        <span className="text-sm font-medium">{agent.performanceScore}</span>
                      </div>
                    </td>
                    <td><span className={`badge badge-${agent.status}`}>{agent.status}</span></td>
                    <td className="text-sm text-muted">{agent.lastSeen}</td>
                    <td>
                      <button className="btn btn-ghost btn-sm" onClick={() => setSelectedAgent(agent)}><Eye size={14} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Agent Detail Modal */}
        {selectedAgent && (
          <div className="modal-overlay" onClick={() => setSelectedAgent(null)}>
            <div className="modal" style={{ maxWidth: 650 }} onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h2 className="text-lg font-bold">Agent Profile</h2>
                <button className="btn btn-ghost" onClick={() => setSelectedAgent(null)}>✕</button>
              </div>
              <div className="modal-body">
                <div className="agent-profile-header">
                  <div className="avatar avatar-lg" style={{ background: agentColors[agents.indexOf(selectedAgent) % agentColors.length] }}>
                    {selectedAgent.avatar}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{selectedAgent.name}</h3>
                    <p className="text-sm text-muted">{selectedAgent.id} • {selectedAgent.region}</p>
                    <div className="flex gap-4" style={{ marginTop: '0.5rem' }}>
                      <span className="text-sm flex items-center gap-1"><Phone size={14} /> {selectedAgent.phone}</span>
                      <span className="text-sm flex items-center gap-1"><Mail size={14} /> {selectedAgent.email}</span>
                    </div>
                  </div>
                </div>
                <div className="grid-3" style={{ marginTop: '1.5rem' }}>
                  <div className="case-detail-section text-center">
                    <div className="text-2xl font-bold">{selectedAgent.casesAssigned}</div>
                    <div className="text-xs text-muted">Total Assigned</div>
                  </div>
                  <div className="case-detail-section text-center">
                    <div className="text-2xl font-bold text-success">{selectedAgent.casesResolved}</div>
                    <div className="text-xs text-muted">Resolved</div>
                  </div>
                  <div className="case-detail-section text-center">
                    <div className="text-2xl font-bold text-primary">{selectedAgent.performanceScore}%</div>
                    <div className="text-xs text-muted">Performance Score</div>
                  </div>
                </div>
                <div style={{ marginTop: '1.5rem' }}>
                  <h4 className="text-sm font-semibold" style={{ marginBottom: '0.75rem' }}>Assigned Cases</h4>
                  {getAgentCases(selectedAgent.id).map(c => (
                    <div key={c.id} className="detail-row">
                      <span className="text-primary font-medium">{c.id}</span>
                      <span>{c.borrowerName}</span>
                      <span className={`badge badge-${c.status}`}>{c.status.replace('_', ' ')}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '1.5rem' }}>
                  <h4 className="text-sm font-semibold" style={{ marginBottom: '0.75rem' }}>Recent Activity</h4>
                  {getAgentLogs(selectedAgent.id).slice(0, 3).map(log => (
                    <div key={log.id} className="activity-item">
                      <div className="activity-dot" />
                      <div className="activity-content">
                        <p className="text-sm"><span className="font-medium">{log.action}</span> — {log.caseId}</p>
                        <span className="text-xs text-muted">{log.time} • {log.location}</span>
                        <p className="text-xs text-muted" style={{ marginTop: '2px' }}>{log.notes}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setSelectedAgent(null)}>Close</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
