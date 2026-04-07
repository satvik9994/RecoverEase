import { useState } from 'react';
import { Bell, MessageSquare, AlertTriangle, CheckCircle2, Send, Smartphone } from 'lucide-react';
import Header from '../components/Header';
import { notifications, cases } from '../data/mockData';
import './Notifications.css';

export default function Notifications() {
  const [activeTab, setActiveTab] = useState('all');
  const [showComposeModal, setShowComposeModal] = useState(false);

  const typeIcons = {
    payment: <CheckCircle2 size={16} />,
    alert: <AlertTriangle size={16} />,
    assignment: <Bell size={16} />,
    sms: <Smartphone size={16} />,
    whatsapp: <MessageSquare size={16} />,
    resolved: <CheckCircle2 size={16} />,
  };

  const typeColors = {
    payment: 'var(--success)',
    alert: 'var(--danger)',
    assignment: 'var(--primary-500)',
    sms: 'var(--warning)',
    whatsapp: '#25D366',
    resolved: 'var(--success)',
  };

  const filtered = activeTab === 'all'
    ? notifications
    : activeTab === 'unread'
      ? notifications.filter(n => !n.read)
      : notifications.filter(n => n.type === activeTab);

  return (
    <div className="page">
      <Header title="Notifications" subtitle="Alerts, reminders, and updates" />
      <div className="page-content">
        <div className="cases-toolbar">
          <div className="tabs" style={{ marginBottom: 0, borderBottom: 'none' }}>
            {[
              { key: 'all', label: 'All' },
              { key: 'unread', label: `Unread (${notifications.filter(n => !n.read).length})` },
              { key: 'alert', label: 'Alerts' },
              { key: 'payment', label: 'Payments' },
              { key: 'sms', label: 'SMS' },
            ].map(tab => (
              <button key={tab.key} className={`tab ${activeTab === tab.key ? 'active' : ''}`} onClick={() => setActiveTab(tab.key)}>
                {tab.label}
              </button>
            ))}
          </div>
          <div className="toolbar-right">
            <button className="btn btn-secondary" onClick={() => setShowComposeModal(true)}>
              <Send size={16} /> Send Reminder
            </button>
          </div>
        </div>

        {/* Notification List */}
        <div className="notifications-list card">
          {filtered.map(n => (
            <div key={n.id} className={`notif-list-item ${!n.read ? 'unread' : ''}`}>
              <div className="notif-icon-circle" style={{ background: `${typeColors[n.type]}15`, color: typeColors[n.type] }}>
                {typeIcons[n.type]}
              </div>
              <div className="notif-body">
                <p className="text-sm">{n.message}</p>
                <span className="text-xs text-muted">{n.time}</span>
              </div>
              <span className="method-badge" style={{ background: `${typeColors[n.type]}15`, color: typeColors[n.type] }}>
                {n.type}
              </span>
            </div>
          ))}
        </div>

        {/* SMS / WhatsApp Simulation */}
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title flex items-center gap-2"><Smartphone size={18} /> SMS Reminders</h3>
              <span className="badge badge-in_progress">Simulated</span>
            </div>
            <p className="text-sm text-muted" style={{ marginBottom: 'var(--space-4)' }}>
              Automated SMS reminders sent to borrowers for upcoming payment deadlines and follow-ups.
            </p>
            <div className="sms-preview">
              <div className="sms-bubble">
                <p className="text-sm">Dear Suresh Gupta, this is a reminder regarding your outstanding loan amount of ₹3,20,000. Please contact your recovery agent or make a payment at your earliest convenience. — RecoverEase</p>
                <span className="text-xs text-muted">Sent: 2 hours ago</span>
              </div>
              <div className="sms-bubble">
                <p className="text-sm">Dear Meena Devi, your next payment of ₹1,00,000 is due on April 10, 2024. Please ensure timely payment to avoid further charges. — RecoverEase</p>
                <span className="text-xs text-muted">Scheduled: Tomorrow 9:00 AM</span>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3 className="card-title flex items-center gap-2"><MessageSquare size={18} style={{ color: '#25D366' }} /> WhatsApp Notifications</h3>
              <span className="badge badge-in_progress">Simulated</span>
            </div>
            <p className="text-sm text-muted" style={{ marginBottom: 'var(--space-4)' }}>
              WhatsApp Business API integration for personalized borrower communication.
            </p>
            <div className="whatsapp-preview">
              <div className="wa-bubble">
                <p className="text-sm">🏦 Payment Reminder</p>
                <p className="text-sm">Hi Ramesh, your EMI of ₹60,000 for Gold Loan is due this week. Pay now via UPI or visit your nearest branch.</p>
                <div className="wa-buttons">
                  <button className="wa-btn">💳 Pay Now</button>
                  <button className="wa-btn">📞 Call Agent</button>
                </div>
                <span className="text-xs text-muted">✓✓ Read • 5:30 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Compose Modal */}
        {showComposeModal && (
          <div className="modal-overlay" onClick={() => setShowComposeModal(false)}>
            <div className="modal" style={{ maxWidth: 500 }} onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h2 className="text-lg font-bold">Send Reminder</h2>
                <button className="btn btn-ghost" onClick={() => setShowComposeModal(false)}>✕</button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Channel</label>
                  <select className="form-select">
                    <option>SMS</option>
                    <option>WhatsApp</option>
                    <option>Both</option>
                  </select>
                </div>
                <div className="form-group" style={{ marginTop: 'var(--space-4)' }}>
                  <label className="form-label">Select Borrower / Case</label>
                  <select className="form-select">
                    <option>Select case...</option>
                    {cases.filter(c => c.status !== 'resolved').map(c => (
                      <option key={c.id}>{c.id} — {c.borrowerName}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group" style={{ marginTop: 'var(--space-4)' }}>
                  <label className="form-label">Message Template</label>
                  <select className="form-select">
                    <option>Payment Reminder</option>
                    <option>Follow-up Notice</option>
                    <option>Legal Warning</option>
                    <option>Custom Message</option>
                  </select>
                </div>
                <div className="form-group" style={{ marginTop: 'var(--space-4)' }}>
                  <label className="form-label">Message Preview</label>
                  <textarea className="form-input" rows={4} defaultValue="Dear [Borrower Name], this is a reminder regarding your outstanding loan amount of ₹[Amount]. Please contact your recovery agent or make a payment at your earliest convenience. — RecoverEase" style={{ resize: 'vertical' }} />
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowComposeModal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={() => setShowComposeModal(false)}><Send size={16} /> Send</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
