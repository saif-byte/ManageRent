import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Home, 
  User,
  Star
} from 'lucide-react';
import './Sidebar.css';

const Sidebar: React.FC = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <Home size={24} />
          <span>ManageRent</span>
        </div>
        <button className="upgrade-btn">
          <Star size={16} fill="currentColor" /> Upgrade
        </button>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/messages" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <MessageSquare size={18} />
          <span>Messages</span>
        </NavLink>
        <NavLink to="/properties" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <Home size={18} />
          <span>Properties</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="nav-item">
          <User size={18} />
          <span>My Account</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
