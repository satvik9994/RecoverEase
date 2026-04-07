import { useState } from 'react';
import { RefreshCw, Maximize2, Navigation } from 'lucide-react';
import Header from '../components/Header';
import { agents } from '../data/mockData';
import './Tracking.css';

const agentColors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#6366f1', '#14b8a6'];

// Mock positions for map pins relative to the map container
const pinPositions = [
  { top: '35%', left: '25%' },
  { top: '20%', left: '50%' },
  { top: '55%', left: '30%' },
  { top: '45%', left: '22%' },
  { top: '70%', left: '60%' },
  { top: '75%', left: '45%' },
  { top: '50%', left: '65%' },
  { top: '28%', left: '78%' },
];

export default function Tracking() {
  const [selectedAgent, setSelectedAgent] = useState(null);
  const activeAgents = agents.filter(a => a.status === 'active');

  return (
    <div className="page">
      <Header title="Live Agent Tracking" subtitle="Real-time GPS-based agent locations" />
      <div className="page-content">
        <div className="tracking-layout">
          {/* Map */}
          <div className="tracking-map-wrapper">
            <div className="tracking-toolbar">
              <div className="flex items-center gap-2">
                <span className="live-indicator"><span className="live-dot" /> Live</span>
                <span className="text-sm text-muted">{activeAgents.length} agents online</span>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-secondary btn-sm"><RefreshCw size={14} /> Refresh</button>
                <button className="btn btn-secondary btn-sm"><Maximize2 size={14} /></button>
              </div>
            </div>
            <div className="map-container" style={{ height: 520 }}>
              {/* India outline hint */}
              <div className="map-label">India — Agent Location Map</div>
              {agents.map((agent, i) => (
                <div
                  key={agent.id}
                  className={`map-pin ${selectedAgent?.id === agent.id ? 'selected' : ''} ${agent.status === 'inactive' ? 'offline' : ''}`}
                  style={{
                    top: pinPositions[i].top,
                    left: pinPositions[i].left,
                    background: agent.status === 'active' ? agentColors[i] : '#94a3b8',
                  }}
                  onClick={() => setSelectedAgent(agent)}
                  title={agent.name}
                >
                  {agent.avatar}
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="tracking-sidebar">
            <h3 className="text-base font-semibold" style={{ marginBottom: 'var(--space-4)' }}>Agent List</h3>
            <div className="tracking-agent-list">
              {agents.map((agent, i) => (
                <div
                  key={agent.id}
                  className={`tracking-agent-item ${selectedAgent?.id === agent.id ? 'selected' : ''}`}
                  onClick={() => setSelectedAgent(agent)}
                >
                  <div className="flex items-center gap-3">
                    <div className="avatar avatar-sm" style={{
                      background: agent.status === 'active' ? agentColors[i] : '#94a3b8'
                    }}>
                      {agent.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{agent.name}</div>
                      <div className="text-xs text-muted">{agent.region}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`badge badge-${agent.status}`} style={{ fontSize: '0.625rem' }}>{agent.status}</span>
                    <div className="text-xs text-muted" style={{ marginTop: '2px' }}>{agent.lastSeen}</div>
                  </div>
                </div>
              ))}
            </div>

            {selectedAgent && (
              <div className="tracking-detail-panel">
                <h4 className="text-sm font-semibold" style={{ marginBottom: 'var(--space-3)' }}>Agent Details</h4>
                <div className="detail-row"><span>Name</span><span className="font-medium">{selectedAgent.name}</span></div>
                <div className="detail-row"><span>Region</span><span>{selectedAgent.region}</span></div>
                <div className="detail-row"><span>Phone</span><span>{selectedAgent.phone}</span></div>
                <div className="detail-row"><span>Status</span><span className={`badge badge-${selectedAgent.status}`}>{selectedAgent.status}</span></div>
                <div className="detail-row"><span>Active Cases</span><span className="font-bold">{selectedAgent.casesAssigned - selectedAgent.casesResolved}</span></div>
                <div className="detail-row"><span>Last Seen</span><span>{selectedAgent.lastSeen}</span></div>
                <div className="detail-row"><span>Coordinates</span><span className="text-xs">{selectedAgent.lat.toFixed(4)}, {selectedAgent.lng.toFixed(4)}</span></div>
                <button className="btn btn-primary btn-sm w-full" style={{ marginTop: 'var(--space-3)' }}>
                  <Navigation size={14} /> Navigate to Agent
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
