import { useState } from 'react';
import { Download, Calendar, TrendingUp, Users, IndianRupee, Briefcase } from 'lucide-react';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import Header from '../components/Header';
import { cases, agents, payments, monthlyRecoveryData, caseStatusData, loanTypeData, agentPerformanceData, bankClients } from '../data/mockData';
import './Reports.css';

export default function Reports() {
  const [activeTab, setActiveTab] = useState('overview');

  const totalLoanAmount = cases.reduce((sum, c) => sum + c.loanAmount, 0);
  const totalRecovered = cases.reduce((sum, c) => sum + c.recoveredAmount, 0);
  const recoveryRate = ((totalRecovered / totalLoanAmount) * 100).toFixed(1);
  const formatCurrency = (amount) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const chartOpts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { usePointStyle: true, padding: 16, font: { size: 12, family: 'Inter' } }
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 11 } } },
      y: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 11 } } }
    }
  };

  return (
    <div className="page">
      <Header title="Reports & Analytics" subtitle="Comprehensive performance insights" />
      <div className="page-content">
        <div className="cases-toolbar">
          <div className="tabs" style={{ marginBottom: 0, borderBottom: 'none' }}>
            {['overview', 'agents', 'banks', 'monthly'].map(tab => (
              <button key={tab} className={`tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          <div className="toolbar-right">
            <select className="form-select" style={{ width: 150 }}>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
              <option>Last Year</option>
            </select>
            <button className="btn btn-secondary"><Download size={16} /> Export PDF</button>
            <button className="btn btn-primary"><Download size={16} /> Export Excel</button>
          </div>
        </div>

        {activeTab === 'overview' && (
          <>
            <div className="grid-4">
              <div className="stat-card">
                <div className="stat-icon blue"><Briefcase size={22} /></div>
                <div className="stat-content"><span className="stat-label">Total Cases</span><span className="stat-value">{cases.length}</span></div>
              </div>
              <div className="stat-card">
                <div className="stat-icon green"><TrendingUp size={22} /></div>
                <div className="stat-content"><span className="stat-label">Recovery Rate</span><span className="stat-value">{recoveryRate}%</span></div>
              </div>
              <div className="stat-card">
                <div className="stat-icon purple"><Users size={22} /></div>
                <div className="stat-content"><span className="stat-label">Active Agents</span><span className="stat-value">{agents.filter(a => a.status === 'active').length}</span></div>
              </div>
              <div className="stat-card">
                <div className="stat-icon cyan"><IndianRupee size={22} /></div>
                <div className="stat-content"><span className="stat-label">Total Recovered</span><span className="stat-value">{formatCurrency(totalRecovered)}</span></div>
              </div>
            </div>

            <div className="grid-2">
              <div className="card">
                <div className="card-header"><h3 className="card-title">Recovery Trend</h3></div>
                <div style={{ height: 300 }}><Line data={monthlyRecoveryData} options={chartOpts} /></div>
              </div>
              <div className="card">
                <div className="card-header"><h3 className="card-title">Cases by Loan Type</h3></div>
                <div style={{ height: 300 }}><Bar data={loanTypeData} options={chartOpts} /></div>
              </div>
            </div>

            <div className="grid-2">
              <div className="card">
                <div className="card-header"><h3 className="card-title">Agent Performance Comparison</h3></div>
                <div style={{ height: 300 }}>
                  <Bar data={agentPerformanceData} options={{ ...chartOpts, scales: { ...chartOpts.scales, x: { ...chartOpts.scales.x, stacked: true }, y: { ...chartOpts.scales.y, stacked: true } } }} />
                </div>
              </div>
              <div className="card">
                <div className="card-header"><h3 className="card-title">Status Distribution</h3></div>
                <div style={{ height: 300 }}>
                  <Doughnut data={caseStatusData} options={{ responsive: true, maintainAspectRatio: false, cutout: '68%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 16 } } } }} />
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'agents' && (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Agent</th>
                  <th>Region</th>
                  <th>Cases Assigned</th>
                  <th>Resolved</th>
                  <th>Resolution Rate</th>
                  <th>Performance Score</th>
                  <th>Efficiency Rating</th>
                </tr>
              </thead>
              <tbody>
                {agents
                  .sort((a, b) => b.performanceScore - a.performanceScore)
                  .map((agent, i) => {
                    const resolutionRate = ((agent.casesResolved / agent.casesAssigned) * 100).toFixed(0);
                    return (
                      <tr key={agent.id}>
                        <td><span className="agent-rank-badge">#{i + 1}</span></td>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="avatar avatar-sm" style={{ background: `hsl(${210 + i * 25}, 65%, 50%)` }}>{agent.avatar}</div>
                            <span className="font-medium">{agent.name}</span>
                          </div>
                        </td>
                        <td>{agent.region}</td>
                        <td className="font-medium">{agent.casesAssigned}</td>
                        <td className="text-success font-medium">{agent.casesResolved}</td>
                        <td>
                          <div className="flex items-center gap-2">
                            <div className="progress-bar" style={{ width: 80 }}>
                              <div className={`progress-fill ${resolutionRate >= 80 ? 'green' : resolutionRate >= 60 ? 'blue' : 'amber'}`} style={{ width: `${resolutionRate}%` }} />
                            </div>
                            <span className="text-sm font-medium">{resolutionRate}%</span>
                          </div>
                        </td>
                        <td className="font-bold">{agent.performanceScore}/100</td>
                        <td>
                          {agent.performanceScore >= 90 ? '⭐⭐⭐⭐⭐' :
                            agent.performanceScore >= 80 ? '⭐⭐⭐⭐' :
                              agent.performanceScore >= 70 ? '⭐⭐⭐' : '⭐⭐'}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'banks' && (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Bank/Client</th>
                  <th>Contact Person</th>
                  <th>Total Cases</th>
                  <th>Active Cases</th>
                  <th>Recovered Amount</th>
                  <th>Pending Amount</th>
                  <th>Recovery Rate</th>
                  <th>Contract Since</th>
                </tr>
              </thead>
              <tbody>
                {bankClients.map(bank => {
                  const rate = ((bank.recoveredAmount / (bank.recoveredAmount + bank.pendingAmount)) * 100).toFixed(0);
                  return (
                    <tr key={bank.id}>
                      <td className="font-semibold">{bank.name}</td>
                      <td className="text-sm">{bank.contactPerson}</td>
                      <td className="font-medium">{bank.totalCases}</td>
                      <td>{bank.activeCases}</td>
                      <td className="text-success font-medium">{formatCurrency(bank.recoveredAmount)}</td>
                      <td className="text-danger font-medium">{formatCurrency(bank.pendingAmount)}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="progress-bar" style={{ width: 80 }}>
                            <div className="progress-fill green" style={{ width: `${rate}%` }} />
                          </div>
                          <span className="text-sm font-medium">{rate}%</span>
                        </div>
                      </td>
                      <td className="text-sm text-muted">{bank.contractStart}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'monthly' && (
          <>
            <div className="card">
              <div className="card-header"><h3 className="card-title">Monthly Recovery Trend (₹ Lakhs)</h3></div>
              <div style={{ height: 360 }}><Line data={monthlyRecoveryData} options={chartOpts} /></div>
            </div>
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Monthly Performance Summary</h3>
              </div>
              <div className="table-container" style={{ border: 'none' }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Month</th>
                      <th>Cases Assigned</th>
                      <th>Cases Resolved</th>
                      <th>Amount Recovered</th>
                      <th>Target</th>
                      <th>Achievement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {['October', 'November', 'December', 'January', 'February', 'March'].map((month, i) => {
                      const recovered = [12.5, 18.2, 22.8, 28.5, 31.2, 38.9][i];
                      const target = [20, 25, 30, 30, 35, 40][i];
                      const achievement = ((recovered / target) * 100).toFixed(0);
                      return (
                        <tr key={month}>
                          <td className="font-medium">{month} 2024</td>
                          <td>{[8, 12, 15, 14, 16, 18][i]}</td>
                          <td className="text-success font-medium">{[5, 9, 11, 12, 13, 16][i]}</td>
                          <td className="font-bold">₹{recovered}L</td>
                          <td className="text-muted">₹{target}L</td>
                          <td>
                            <span className={`badge ${parseInt(achievement) >= 90 ? 'badge-resolved' : parseInt(achievement) >= 70 ? 'badge-in_progress' : 'badge-pending'}`}>
                              {achievement}%
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
