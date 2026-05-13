import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, CheckSquare, Settings, Award } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Company Tracks', path: '/companies', icon: <Briefcase size={20} /> },
    { name: 'All Tasks', path: '/tasks', icon: <CheckSquare size={20} /> },
    { name: 'Achievements', path: '/achievements', icon: <Award size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  return (
    <aside className="sidebar">
      <div className="logo" style={{ marginBottom: 40, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ background: 'var(--primary)', color: 'white', padding: 8, borderRadius: 8 }}>
          <Briefcase size={24} />
        </div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--primary)' }}>PrepTracker</h2>
      </div>
      
      <nav style={{ flex: 1 }}>
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 16px',
              textDecoration: 'none',
              color: isActive ? 'var(--primary)' : 'var(--text-muted)',
              background: isActive ? '#eef2ff' : 'transparent',
              borderRadius: 'var(--radius-md)',
              marginBottom: 8,
              fontWeight: isActive ? 600 : 500,
              transition: 'all 0.2s'
            })}
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div style={{ marginTop: 'auto', padding: 16, background: '#f1f5f9', borderRadius: 'var(--radius-md)' }}>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>CAMPUS READY PRO</p>
        <p style={{ fontSize: 10, color: 'var(--text-muted)' }}>v2.0 Advanced Dashboard</p>
      </div>
    </aside>
  );
};

export default Sidebar;
