import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Users, FileText, Calendar, ChevronRight, MessageSquare } from 'lucide-react';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  return (
    <div className="dashboard-container">
      <div className="dashboard-main">
        <h1 className="page-title">Hello, Alex</h1>

        <div className="action-card">
          <div className="action-card-content">
            <div className="progress-circle">
              <Home size={24} color="#28a745" />
            </div>
            <div className="action-text">
              <h3>Finish adding your rentals</h3>
              <p>1 of 2 units added.</p>
            </div>
            <Link to="/add-property" className="btn-primary">ADD A RENTAL</Link>
          </div>
        </div>

        <div className="section-header">
          <h2>VACANCY</h2>
          <button className="icon-btn"><ChevronRight size={16} /></button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <Home size={24} color="#6c757d" />
            <div className="stat-label">MARKETING ON</div>
            <div className="stat-value">3</div>
          </div>
          <div className="stat-card">
            <Users size={24} color="#6c757d" />
            <div className="stat-label">LEADS</div>
            <div className="stat-value">12</div>
          </div>
          <div className="stat-card">
            <FileText size={24} color="#6c757d" />
            <div className="stat-label">APPLICANTS</div>
            <div className="stat-value">4</div>
          </div>
          <div className="stat-card">
            <Calendar size={24} color="#6c757d" />
            <div className="stat-label">SHOWINGS</div>
            <div className="stat-value">2</div>
          </div>
        </div>

        <div className="section-header">
          <h2>RESIDENCY</h2>
          <button className="icon-btn"><ChevronRight size={16} /></button>
        </div>

        <div className="payments-card">
          <div className="payments-header">
            <h3>November Payments</h3>
            <div className="toggle-btn">
              <button className="active">Month</button>
              <button>Year</button>
            </div>
          </div>
          <div className="payments-grid">
            <div className="payment-stat">
              <div className="payment-label">RENT COLLECTED</div>
              <div className="payment-value green">$4,250</div>
            </div>
            <div className="payment-stat">
              <div className="payment-label">PAST DUE</div>
              <div className="payment-value red">$850</div>
            </div>
          </div>
          <div className="payments-actions">
            <button className="btn-text">RECORD PAYMENT</button>
            <button className="btn-text">SET UP PAYMENTS</button>
          </div>
        </div>
      </div>

      <div className="dashboard-sidebar">
        <div className="premium-card">
          <div className="premium-icon">et</div>
          <div className="premium-content">
            <h3>Become a Premium Member</h3>
            <p>Get the all-inclusive access to everything ManageRent has to offer!</p>
            <button className="btn-outline">LEARN MORE</button>
          </div>
        </div>

        <div className="quick-links">
          <div className="quick-link-item">
            <span>Screen a Tenant</span>
            <ChevronRight size={16} />
          </div>
          <div className="quick-link-item">
            <span>Invite to Apply</span>
            <ChevronRight size={16} />
          </div>
          <div className="quick-link-item">
            <span>Get a Lease Agreement</span>
            <ChevronRight size={16} />
          </div>
          <div className="quick-link-item">
            <span>Build a Lease Addendum</span>
            <ChevronRight size={16} />
          </div>
          <div className="quick-link-item">
            <span>E-Sign a Document</span>
            <ChevronRight size={16} />
          </div>
          <div className="quick-link-item">
            <span>Get Landlord Forms</span>
            <ChevronRight size={16} />
          </div>
        </div>
      </div>
      
      <div className="floating-chat">
        <MessageSquare size={24} />
      </div>
    </div>
  );
};

export default Dashboard;
