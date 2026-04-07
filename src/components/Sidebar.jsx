import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Briefcase, Users, MapPin, Bell, BarChart3,
  CreditCard, Settings, LogOut, ChevronLeft, ChevronRight, Shield
} from 'lucide-react';
import { useState } from 'react';
import './Sidebar.css';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/cases', label: 'Cases', icon: Briefcase },
  { path: '/agents', label: 'Agents', icon: Users },
  { path: '/tracking', label: 'Live Tracking', icon: MapPin },
  { path: '/payments', label: 'Payments', icon: CreditCard },
  { path: '/reports', label: 'Reports', icon: BarChart3 },
  { path: '/notifications', label: 'Notifications', icon: Bell },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon">
            <Shield size={20} />
          </div>
          {!collapsed && <span className="logo-text">RecoverEase</span>}
        </div>
        <button
          className="sidebar-toggle"
          onClick={() => setCollapsed(!collapsed)}
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          {!collapsed && <span className="nav-section-label">Main Menu</span>}
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
                title={collapsed ? item.label : undefined}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                {!collapsed && <span>{item.label}</span>}
                {item.path === '/notifications' && !collapsed && (
                  <span className="nav-badge">3</span>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>

      <div className="sidebar-footer">
        <NavLink
          to="/settings"
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          title={collapsed ? 'Settings' : undefined}
        >
          <Settings size={20} />
          {!collapsed && <span>Settings</span>}
        </NavLink>
        <NavLink to="/" className="nav-item logout" title={collapsed ? 'Logout' : undefined}>
          <LogOut size={20} />
          {!collapsed && <span>Logout</span>}
        </NavLink>
        {!collapsed && (
          <div className="sidebar-user">
            <div className="avatar" style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' }}>
              AO
            </div>
            <div className="sidebar-user-info">
              <span className="sidebar-user-name">Admin Owner</span>
              <span className="sidebar-user-role">Agency Admin</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
