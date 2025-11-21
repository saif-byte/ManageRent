import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Info } from 'lucide-react';
import { useProperties } from '../context/PropertyContext';
import './Properties.css';

const Properties: React.FC = () => {
  const { properties } = useProperties();

  return (
    <div className="properties-container">
      <div className="properties-header">
        <div className="header-left">
          <div className="header-icon">
            <Home size={24} color="#28a745" />
          </div>
          <h1>Properties</h1>
          <span className="header-meta">{properties.length} of {properties.length + 1} units added. <a href="#">Edit total</a></span>
        </div>
        <Link to="/add-property" className="btn-primary-dark">ADD NEW PROPERTY</Link>
      </div>

      {properties.map(property => (
        <div key={property.id} className="property-card" style={{ marginBottom: '20px' }}>
          <div className="property-main">
            <div className="property-image-placeholder">
              <Home size={48} color="#cbd5e0" />
            </div>
            <div className="property-details">
              <h2>{property.address}</h2>
              <p className="property-address">{property.city}, {property.state} {property.zip}</p>
              
              <div className="property-specs">
                <div className="spec-label">BEDS/BATHS</div>
                <div className="spec-value">
                  {property.units.length > 0 
                    ? `${property.units[0].beds} | ${property.units[0].baths}` 
                    : '— | —'}
                </div>
              </div>
            </div>
          </div>
          
          <div className="property-alert">
            <div className="alert-content">
              <Info size={20} className="alert-icon" />
              <span>Add more details for this rental.</span>
            </div>
            <button className="btn-text-blue">COMPLETE SET UP</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Properties;
