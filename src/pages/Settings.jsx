import { useState } from 'react';
import Header from '../components/Header';
import { 
  User, Shield, Bell, Globe, Database, Key, 
  Upload, Camera, ChevronRight, Save, Eye, EyeOff,
  Smartphone, Mail, MessageSquare, Clock
} from 'lucide-react';
import './Settings.css';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: 'Admin Owner',
    email: 'admin@recovease.in',
    phone: '+91 98765 43210',
    role: 'Agency Admin',
    company: 'RecoverEase Agency Pvt Ltd',
    address: '12, MG Road, Mumbai - 400001',
  });

  const [notifPrefs, setNotifPrefs] = useState({
    emailAlerts: true,
    smsAlerts: true,
    paymentAlerts: true,
    agentUpdates: true,
    weeklyReports: true,
    caseEscalations: true,
    whatsappAlerts: false,
    dailyDigest: false,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'integrations', label: 'Integrations', icon: Globe },
    { id: 'data', label: 'Data & Export', icon: Database },
  ];

  return (
    <div className="page">
      <Header title="Settings" subtitle="Manage your account and preferences" />
      <div className="page-content">
        {/* Saved toast */}
        {saved && (
          <div className="settings-toast">
            <span>✓</span> Settings saved successfully!
          </div>
        )}

        <div className="settings-layout">
          {/* Settings Navigation */}
          <div className="settings-nav card">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`settings-nav-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <tab.icon size={18} />
                <span>{tab.label}</span>
                <ChevronRight size={14} className="nav-arrow" />
              </button>
            ))}
          </div>

          {/* Settings Content */}
          <div className="settings-content">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Profile Information</h3>
                  <p className="text-sm text-gray-500">Manage your personal and company details</p>
                </div>
                <div className="card-body">
                  {/* Avatar Section */}
                  <div className="profile-avatar-section">
                    <div className="profile-avatar-large" style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' }}>
                      AO
                    </div>
                    <div className="profile-avatar-actions">
                      <button className="btn btn-sm btn-outline">
                        <Camera size={14} />
                        Change Photo
                      </button>
                      <p className="text-xs text-gray-400" style={{ marginTop: '4px' }}>JPG, PNG. Max 2MB</p>
                    </div>
                  </div>

                  <div className="settings-divider" />

                  {/* Form Fields */}
                  <div className="settings-form-grid">
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        className="form-input"
                        value={profile.name}
                        onChange={e => setProfile({...profile, name: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        className="form-input"
                        value={profile.email}
                        onChange={e => setProfile({...profile, email: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        className="form-input"
                        value={profile.phone}
                        onChange={e => setProfile({...profile, phone: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Role</label>
                      <input type="text" className="form-input" value={profile.role} disabled />
                    </div>
                    <div className="form-group full-width">
                      <label className="form-label">Company / Agency Name</label>
                      <input
                        type="text"
                        className="form-input"
                        value={profile.company}
                        onChange={e => setProfile({...profile, company: e.target.value})}
                      />
                    </div>
                    <div className="form-group full-width">
                      <label className="form-label">Address</label>
                      <input
                        type="text"
                        className="form-input"
                        value={profile.address}
                        onChange={e => setProfile({...profile, address: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="settings-actions">
                    <button className="btn btn-primary" onClick={handleSave}>
                      <Save size={16} />
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Notification Preferences</h3>
                  <p className="text-sm text-gray-500">Choose how you want to receive alerts</p>
                </div>
                <div className="card-body">
                  <div className="notif-pref-section">
                    <h4 className="notif-section-title">
                      <Mail size={16} /> Email Notifications
                    </h4>
                    <div className="toggle-row">
                      <div>
                        <p className="toggle-label">Email Alerts</p>
                        <p className="toggle-desc">Receive case updates via email</p>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={notifPrefs.emailAlerts} onChange={() => setNotifPrefs({...notifPrefs, emailAlerts: !notifPrefs.emailAlerts})} />
                        <span className="slider"></span>
                      </label>
                    </div>
                    <div className="toggle-row">
                      <div>
                        <p className="toggle-label">Weekly Reports</p>
                        <p className="toggle-desc">Summary of weekly performance</p>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={notifPrefs.weeklyReports} onChange={() => setNotifPrefs({...notifPrefs, weeklyReports: !notifPrefs.weeklyReports})} />
                        <span className="slider"></span>
                      </label>
                    </div>
                    <div className="toggle-row">
                      <div>
                        <p className="toggle-label">Daily Digest</p>
                        <p className="toggle-desc">Daily summary at 9 AM</p>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={notifPrefs.dailyDigest} onChange={() => setNotifPrefs({...notifPrefs, dailyDigest: !notifPrefs.dailyDigest})} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>

                  <div className="settings-divider" />

                  <div className="notif-pref-section">
                    <h4 className="notif-section-title">
                      <Smartphone size={16} /> Push & SMS
                    </h4>
                    <div className="toggle-row">
                      <div>
                        <p className="toggle-label">SMS Alerts</p>
                        <p className="toggle-desc">Critical alerts via SMS</p>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={notifPrefs.smsAlerts} onChange={() => setNotifPrefs({...notifPrefs, smsAlerts: !notifPrefs.smsAlerts})} />
                        <span className="slider"></span>
                      </label>
                    </div>
                    <div className="toggle-row">
                      <div>
                        <p className="toggle-label">Payment Alerts</p>
                        <p className="toggle-desc">Instant payment receipts</p>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={notifPrefs.paymentAlerts} onChange={() => setNotifPrefs({...notifPrefs, paymentAlerts: !notifPrefs.paymentAlerts})} />
                        <span className="slider"></span>
                      </label>
                    </div>
                    <div className="toggle-row">
                      <div>
                        <p className="toggle-label">Case Escalations</p>
                        <p className="toggle-desc">Alert when cases are escalated</p>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={notifPrefs.caseEscalations} onChange={() => setNotifPrefs({...notifPrefs, caseEscalations: !notifPrefs.caseEscalations})} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>

                  <div className="settings-divider" />

                  <div className="notif-pref-section">
                    <h4 className="notif-section-title">
                      <MessageSquare size={16} /> WhatsApp
                    </h4>
                    <div className="toggle-row">
                      <div>
                        <p className="toggle-label">WhatsApp Alerts</p>
                        <p className="toggle-desc">Receive updates via WhatsApp Business</p>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={notifPrefs.whatsappAlerts} onChange={() => setNotifPrefs({...notifPrefs, whatsappAlerts: !notifPrefs.whatsappAlerts})} />
                        <span className="slider"></span>
                      </label>
                    </div>
                    <div className="toggle-row">
                      <div>
                        <p className="toggle-label">Agent Activity Updates</p>
                        <p className="toggle-desc">Agent check-in/check-out notifications</p>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={notifPrefs.agentUpdates} onChange={() => setNotifPrefs({...notifPrefs, agentUpdates: !notifPrefs.agentUpdates})} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>

                  <div className="settings-actions">
                    <button className="btn btn-primary" onClick={handleSave}>
                      <Save size={16} />
                      Save Preferences
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Security Settings</h3>
                  <p className="text-sm text-gray-500">Manage your password and authentication</p>
                </div>
                <div className="card-body">
                  <div className="security-section">
                    <h4 className="notif-section-title">
                      <Key size={16} /> Change Password
                    </h4>
                    <div className="settings-form-grid">
                      <div className="form-group full-width">
                        <label className="form-label">Current Password</label>
                        <div className="password-input-wrapper">
                          <input type={showPassword ? 'text' : 'password'} className="form-input" placeholder="Enter current password" />
                          <button className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">New Password</label>
                        <input type="password" className="form-input" placeholder="Enter new password" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Confirm New Password</label>
                        <input type="password" className="form-input" placeholder="Confirm new password" />
                      </div>
                    </div>
                  </div>

                  <div className="settings-divider" />

                  <div className="security-section">
                    <h4 className="notif-section-title">
                      <Shield size={16} /> Two-Factor Authentication
                    </h4>
                    <div className="tfa-card">
                      <div className="tfa-info">
                        <div className="tfa-icon-wrap">
                          <Smartphone size={24} />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">Authenticator App</p>
                          <p className="text-xs text-gray-500">Use an authenticator app for secure 2FA</p>
                        </div>
                      </div>
                      <button className="btn btn-sm btn-outline">Enable</button>
                    </div>
                    <div className="tfa-card">
                      <div className="tfa-info">
                        <div className="tfa-icon-wrap">
                          <Mail size={24} />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">Email Verification</p>
                          <p className="text-xs text-gray-500">Receive a code via email for login</p>
                        </div>
                      </div>
                      <span className="badge badge-success">Active</span>
                    </div>
                  </div>

                  <div className="settings-divider" />

                  <div className="security-section">
                    <h4 className="notif-section-title">
                      <Clock size={16} /> Active Sessions
                    </h4>
                    <div className="session-list">
                      <div className="session-item">
                        <div className="session-icon">🖥️</div>
                        <div className="session-info">
                          <p className="font-semibold text-sm">Windows — Chrome 122</p>
                          <p className="text-xs text-gray-400">Mumbai, India • Current session</p>
                        </div>
                        <span className="badge badge-success">Active</span>
                      </div>
                      <div className="session-item">
                        <div className="session-icon">📱</div>
                        <div className="session-info">
                          <p className="font-semibold text-sm">Android — RecoverEase App</p>
                          <p className="text-xs text-gray-400">Mumbai, India • 2 hours ago</p>
                        </div>
                        <button className="btn btn-sm btn-outline text-danger">Revoke</button>
                      </div>
                    </div>
                  </div>

                  <div className="settings-actions">
                    <button className="btn btn-primary" onClick={handleSave}>
                      <Save size={16} />
                      Update Security
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Integrations Tab */}
            {activeTab === 'integrations' && (
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Integrations</h3>
                  <p className="text-sm text-gray-500">Connect third-party services</p>
                </div>
                <div className="card-body">
                  <div className="integrations-grid">
                    {[
                      { name: 'WhatsApp Business', desc: 'Send automated reminders via WhatsApp', status: 'connected', color: '#25d366', icon: '💬' },
                      { name: 'Razorpay', desc: 'Accept online payments', status: 'connected', color: '#0066ff', icon: '💳' },
                      { name: 'Google Maps', desc: 'Agent GPS tracking & geofencing', status: 'connected', color: '#34a853', icon: '🗺️' },
                      { name: 'Twilio SMS', desc: 'Automated SMS notifications', status: 'not_connected', color: '#e74c3c', icon: '📱' },
                      { name: 'CIBIL API', desc: 'Credit score & report lookups', status: 'not_connected', color: '#1a0dab', icon: '📊' },
                      { name: 'Slack', desc: 'Team notifications & alerts', status: 'not_connected', color: '#4a154b', icon: '🔔' },
                    ].map(int => (
                      <div key={int.name} className="integration-card">
                        <div className="integration-header">
                          <span className="integration-icon">{int.icon}</span>
                          <span className={`badge ${int.status === 'connected' ? 'badge-success' : 'badge-gray'}`}>
                            {int.status === 'connected' ? 'Connected' : 'Not Connected'}
                          </span>
                        </div>
                        <h4 className="font-semibold text-sm">{int.name}</h4>
                        <p className="text-xs text-gray-500" style={{ marginTop: '4px' }}>{int.desc}</p>
                        <button className={`btn btn-sm ${int.status === 'connected' ? 'btn-outline' : 'btn-primary'}`} style={{ marginTop: 'var(--space-4)' }}>
                          {int.status === 'connected' ? 'Configure' : 'Connect'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Data & Export Tab */}
            {activeTab === 'data' && (
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Data & Export</h3>
                  <p className="text-sm text-gray-500">Manage your data and download reports</p>
                </div>
                <div className="card-body">
                  <div className="data-export-section">
                    <h4 className="notif-section-title">
                      <Database size={16} /> Export Data
                    </h4>
                    <div className="export-options-grid">
                      {[
                        { label: 'All Cases', desc: 'Export complete case history', format: 'CSV/Excel', records: '12 records' },
                        { label: 'Payment Records', desc: 'Export all payment transactions', format: 'CSV/Excel', records: '17 records' },
                        { label: 'Agent Performance', desc: 'Agent metrics & KPIs', format: 'PDF/Excel', records: '8 records' },
                        { label: 'Monthly Report', desc: 'Comprehensive monthly summary', format: 'PDF', records: 'Current month' },
                      ].map(exp => (
                        <div key={exp.label} className="export-card">
                          <div className="export-card-info">
                            <h4 className="font-semibold text-sm">{exp.label}</h4>
                            <p className="text-xs text-gray-500">{exp.desc}</p>
                            <div className="export-meta">
                              <span className="badge badge-outline">{exp.format}</span>
                              <span className="text-xs text-gray-400">{exp.records}</span>
                            </div>
                          </div>
                          <button className="btn btn-sm btn-primary">
                            <Upload size={14} />
                            Export
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="settings-divider" />

                  <div className="data-export-section">
                    <h4 className="notif-section-title">
                      <Upload size={16} /> Import Data
                    </h4>
                    <div className="file-upload-area">
                      <Upload size={32} className="text-gray-300" />
                      <p className="font-semibold text-sm">Upload CSV or Excel file</p>
                      <p className="text-xs text-gray-400">Drag & drop or click to browse</p>
                      <button className="btn btn-sm btn-outline" style={{ marginTop: 'var(--space-3)' }}>Browse Files</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
