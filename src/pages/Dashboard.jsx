import {
  Briefcase, TrendingUp, Users, IndianRupee, AlertTriangle,
  CheckCircle2, Clock, XCircle, ArrowUpRight, ArrowDownRight, Eye
} from 'lucide-react';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement, Tooltip, Legend, Filler
} from 'chart.js';
import Header from '../components/Header';
import { cases, agents, monthlyRecoveryData, caseStatusData, loanTypeData, agentPerformanceData, activityLogs } from '../data/mockData';
import './Dashboard.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend, Filler);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: { usePointStyle: true, padding: 20, font: { size: 12, family: 'Inter' } }
    }
  },
  scales: {
    x: { grid: { display: false }, ticks: { font: { size: 11, family: 'Inter' } } },
    y: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 11, family: 'Inter' } } }
  }
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '72%',
  plugins: {
    legend: {
      position: 'bottom',
      labels: { usePointStyle: true, padding: 16, font: { size: 12, family: 'Inter' } }
    }
  }
};

const barOptions = {
  ...chartOptions,
  scales: {
    ...chartOptions.scales,
    x: { ...chartOptions.scales.x, stacked: true },
    y: { ...chartOptions.scales.y, stacked: true }
  }
};

export default function Dashboard() {
  const totalLoanAmount = cases.reduce((sum, c) => sum + c.loanAmount, 0);
  const totalRecovered = cases.reduce((sum, c) => sum + c.recoveredAmount, 0);
  const totalOutstanding = cases.reduce((sum, c) => sum + c.outstandingAmount, 0);
  const recoveryRate = ((totalRecovered / totalLoanAmount) * 100).toFixed(1);
  const pendingCases = cases.filter(c => c.status === 'pending').length;
  const inProgressCases = cases.filter(c => c.status === 'in_progress').length;
  const resolvedCases = cases.filter(c => c.status === 'resolved').length;

  const formatCurrency = (amount) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="page">
      <Header title="Dashboard" subtitle="Welcome back, Agency Admin" />
      
      <div className="page-content">
        {/* Stat Cards */}
        <div className="grid-4">
          <div className="stat-card">
            <div className="stat-icon blue"><Briefcase size={22} /></div>
            <div className="stat-content">
              <span className="stat-label">Total Cases</span>
              <span className="stat-value">{cases.length}</span>
              <span className="stat-change positive"><ArrowUpRight size={12} /> +12% this month</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green"><IndianRupee size={22} /></div>
            <div className="stat-content">
              <span className="stat-label">Total Recovered</span>
              <span className="stat-value">{formatCurrency(totalRecovered)}</span>
              <span className="stat-change positive"><ArrowUpRight size={12} /> +18.3%</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon amber"><Clock size={22} /></div>
            <div className="stat-content">
              <span className="stat-label">Outstanding</span>
              <span className="stat-value">{formatCurrency(totalOutstanding)}</span>
              <span className="stat-change negative"><ArrowDownRight size={12} /> -5.2%</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon purple"><TrendingUp size={22} /></div>
            <div className="stat-content">
              <span className="stat-label">Recovery Rate</span>
              <span className="stat-value">{recoveryRate}%</span>
              <span className="stat-change positive"><ArrowUpRight size={12} /> +3.1%</span>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="dashboard-charts">
          <div className="card chart-card-wide">
            <div className="card-header">
              <h3 className="card-title">Recovery Trend</h3>
              <select className="form-select" style={{ width: 'auto', fontSize: '0.8125rem', padding: '0.375rem 0.75rem' }}>
                <option>Last 6 Months</option>
                <option>Last Year</option>
              </select>
            </div>
            <div className="chart-container-line">
              <Line data={monthlyRecoveryData} options={chartOptions} />
            </div>
          </div>

          <div className="card chart-card-narrow">
            <div className="card-header">
              <h3 className="card-title">Case Status</h3>
            </div>
            <div className="chart-container-doughnut">
              <Doughnut data={caseStatusData} options={doughnutOptions} />
            </div>
            <div className="doughnut-center-stats">
              <div className="dcs-value">{cases.length}</div>
              <div className="dcs-label">Total</div>
            </div>
          </div>
        </div>

        {/* Second Row */}
        <div className="dashboard-charts">
          <div className="card chart-card-narrow">
            <div className="card-header">
              <h3 className="card-title">Cases by Loan Type</h3>
            </div>
            <div className="chart-container-bar">
              <Bar data={loanTypeData} options={{ ...chartOptions, indexAxis: 'y' }} />
            </div>
          </div>
          <div className="card chart-card-wide">
            <div className="card-header">
              <h3 className="card-title">Agent Performance</h3>
            </div>
            <div className="chart-container-bar">
              <Bar data={agentPerformanceData} options={barOptions} />
            </div>
          </div>
        </div>

        {/* Quick Info Row */}
        <div className="grid-3">
          {/* Status Summary */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Case Summary</h3>
            </div>
            <div className="status-summary-list">
              <div className="status-summary-item">
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-warning" />
                  <span className="text-sm font-medium">Pending</span>
                </div>
                <span className="font-semibold">{pendingCases}</span>
              </div>
              <div className="status-summary-item">
                <div className="flex items-center gap-3">
                  <TrendingUp size={16} className="text-primary" />
                  <span className="text-sm font-medium">In Progress</span>
                </div>
                <span className="font-semibold">{inProgressCases}</span>
              </div>
              <div className="status-summary-item">
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={16} className="text-success" />
                  <span className="text-sm font-medium">Resolved</span>
                </div>
                <span className="font-semibold">{resolvedCases}</span>
              </div>
              <div className="status-summary-item">
                <div className="flex items-center gap-3">
                  <XCircle size={16} className="text-danger" />
                  <span className="text-sm font-medium">Failed</span>
                </div>
                <span className="font-semibold">1</span>
              </div>
            </div>
          </div>

          {/* Top Agents */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Top Performing Agents</h3>
            </div>
            <div className="top-agents-list">
              {agents
                .filter(a => a.status === 'active')
                .sort((a, b) => b.performanceScore - a.performanceScore)
                .slice(0, 4)
                .map((agent, i) => (
                  <div key={agent.id} className="top-agent-item">
                    <div className="flex items-center gap-3">
                      <span className="agent-rank">#{i + 1}</span>
                      <div className="avatar avatar-sm" style={{
                        background: `hsl(${210 + i * 30}, 70%, ${45 + i * 5}%)`
                      }}>{agent.avatar}</div>
                      <div>
                        <div className="text-sm font-medium">{agent.name}</div>
                        <div className="text-xs text-muted">{agent.region}</div>
                      </div>
                    </div>
                    <div className="agent-score">
                      <span className="text-sm font-bold">{agent.performanceScore}</span>
                      <div className="progress-bar" style={{ width: 50 }}>
                        <div
                          className={`progress-fill ${agent.performanceScore >= 90 ? 'green' : agent.performanceScore >= 75 ? 'blue' : 'amber'}`}
                          style={{ width: `${agent.performanceScore}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Recent Activity</h3>
            </div>
            <div className="activity-list">
              {activityLogs.slice(0, 5).map(log => (
                <div key={log.id} className="activity-item">
                  <div className="activity-dot" />
                  <div className="activity-content">
                    <p className="text-sm">
                      <span className="font-medium">{log.agentName}</span>
                      {' — '}
                      <span className="text-muted">{log.action}</span>
                    </p>
                    <span className="text-xs text-muted">{log.time} • {log.caseId}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Risk Prediction */}
        <div className="card ai-insights-card">
          <div className="card-header">
            <div className="flex items-center gap-3">
              <div className="ai-badge">
                <span className="ai-badge-dot" />
                AI Insights
              </div>
              <h3 className="card-title">Recovery Risk Prediction</h3>
            </div>
          </div>
          <div className="ai-insights-grid">
            {cases
              .filter(c => c.status !== 'resolved')
              .sort((a, b) => b.riskScore - a.riskScore)
              .slice(0, 5)
              .map(c => (
                <div key={c.id} className="risk-card">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold">{c.borrowerName}</div>
                      <div className="text-xs text-muted">{c.id} • {c.loanType}</div>
                    </div>
                    <div className={`risk-score-badge ${c.riskScore >= 80 ? 'critical' : c.riskScore >= 60 ? 'high' : c.riskScore >= 40 ? 'medium' : 'low'}`}>
                      {c.riskScore}
                    </div>
                  </div>
                  <div className="risk-meter" style={{ marginTop: '0.75rem' }}>
                    <div className="risk-bar" style={{ flex: 1 }}>
                      <div
                        className="risk-fill"
                        style={{
                          width: `${c.riskScore}%`,
                          background: c.riskScore >= 80 ? '#ef4444' : c.riskScore >= 60 ? '#f59e0b' : c.riskScore >= 40 ? '#3b82f6' : '#10b981'
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted">
                      {c.riskScore >= 80 ? 'Critical' : c.riskScore >= 60 ? 'High' : c.riskScore >= 40 ? 'Medium' : 'Low'}
                    </span>
                  </div>
                  <div className="text-xs text-muted" style={{ marginTop: '0.5rem' }}>
                    Outstanding: {formatCurrency(c.outstandingAmount)}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
