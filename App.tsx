import React from 'react';
import { NavLink } from 'react-router-dom';

export const BottomNav: React.FC = () => {
  const items = [
    { to: '/', label: 'Call', icon: '\u260E', end: true },
    { to: '/dashboard', label: 'Dashboard', icon: '\u25A6' },
    { to: '/followups', label: 'Follow-ups', icon: '\u23F0' },
    { to: '/practice', label: 'Practice', icon: '\u25B6' },
    { to: '/settings', label: 'Settings', icon: '\u2699' },
  ];
  return (
    <nav className="bottom-nav">
      {items.map((it) => (
        <NavLink key={it.to} to={it.to} end={it.end} className={({ isActive }) => (isActive ? 'active' : '')}>
          <span className="nav-icon">{it.icon}</span>
          <span>{it.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};
