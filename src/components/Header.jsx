import { Bell, Search, Menu } from 'lucide-react';
import { useState } from 'react';
import { notifications } from '../data/mockData';
import './Header.css';

export default function Header({ title, subtitle }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="app-header">
      <div className="header-left">
        <div>
          <h1 className="header-title">{title}</h1>
          {subtitle && <p className="header-subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="header-right">
        <div className="search-input-wrapper header-search">
          <Search size={16} />
          <input type="text" className="form-input" placeholder="Search cases, agents..." />
        </div>

        <div className="dropdown">
          <button
            className="btn-icon header-icon-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            {unreadCount > 0 && <span className="notification-dot" />}
          </button>
          {showNotifications && (
            <div className="dropdown-menu notification-dropdown">
              <div className="notification-dropdown-header">
                <span className="font-semibold text-sm">Notifications</span>
                <span className="text-xs text-primary">{unreadCount} new</span>
              </div>
              {notifications.slice(0, 5).map(n => (
                <div key={n.id} className={`notification-item ${!n.read ? 'unread' : ''}`}>
                  <div className="notification-icon-wrapper">
                    {n.type === 'payment' && <span className="notif-dot green" />}
                    {n.type === 'alert' && <span className="notif-dot red" />}
                    {n.type === 'assignment' && <span className="notif-dot blue" />}
                    {n.type === 'sms' && <span className="notif-dot amber" />}
                    {n.type === 'whatsapp' && <span className="notif-dot green" />}
                    {n.type === 'resolved' && <span className="notif-dot green" />}
                  </div>
                  <div className="notification-content">
                    <p className="notification-text">{n.message}</p>
                    <span className="notification-time">{n.time}</span>
                  </div>
                </div>
              ))}
              <div className="notification-dropdown-footer">
                <a href="/notifications">View all notifications</a>
              </div>
            </div>
          )}
        </div>

        <div className="header-user">
          <div className="avatar avatar-sm" style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' }}>
            AO
          </div>
        </div>
      </div>
    </header>
  );
}
