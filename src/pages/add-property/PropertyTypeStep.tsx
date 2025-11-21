import React from 'react';
import { Home, Building, Building2, Warehouse, Key } from 'lucide-react';

interface PropertyTypeStepProps {
  data: any;
  updateData: (data: any) => void;
  onNext: () => void;
}

const PropertyTypeStep: React.FC<PropertyTypeStepProps> = ({ data, updateData, onNext }) => {
  const handleTypeSelect = (type: string) => {
    updateData({ propertyType: type });
  };

  const handleRoomRentalChange = (val: boolean) => {
    updateData({ hasRoomRentals: val });
  };

  return (
    <div>
      <h2 className="step-title">Which best describes your property?</h2>
      
      <div className="property-type-grid">
        <div 
          className={`type-card ${data.propertyType === 'Single-Family' ? 'selected' : ''}`}
          onClick={() => handleTypeSelect('Single-Family')}
        >
          <Home size={32} className="type-icon" />
          <div className="type-title">Single-Family House</div>
          <div className="type-desc">Standalone residence</div>
        </div>
        
        <div 
          className={`type-card ${data.propertyType === 'Townhouse' ? 'selected' : ''}`}
          onClick={() => handleTypeSelect('Townhouse')}
        >
          <Building size={32} className="type-icon" />
          <div className="type-title">Townhouse</div>
          <div className="type-desc">Individual unit</div>
        </div>

        <div 
          className={`type-card ${data.propertyType === 'Condominium' ? 'selected' : ''}`}
          onClick={() => handleTypeSelect('Condominium')}
        >
          <Building2 size={32} className="type-icon" />
          <div className="type-title">Condominium</div>
          <div className="type-desc">Individual unit</div>
        </div>

        <div 
          className={`type-card ${data.propertyType === 'Multi-Family' ? 'selected' : ''}`}
          onClick={() => handleTypeSelect('Multi-Family')}
        >
          <Warehouse size={32} className="type-icon" />
          <div className="type-title">Small Multi-Family</div>
          <div className="type-desc">2-4 units at the property</div>
        </div>

        <div 
          className={`type-card ${data.propertyType === 'Apartment' ? 'selected' : ''}`}
          onClick={() => handleTypeSelect('Apartment')}
        >
          <Building size={32} className="type-icon" />
          <div className="type-title">Apartment Building</div>
          <div className="type-desc">5+ units at the property</div>
        </div>

        <div 
          className={`type-card ${data.propertyType === 'Other' ? 'selected' : ''}`}
          onClick={() => handleTypeSelect('Other')}
        >
          <Key size={32} className="type-icon" />
          <div className="type-title">Other Types</div>
          <div className="type-desc">Mixed-use, RV park, etc.</div>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Will you have room rentals?</label>
        <div className="radio-group">
          <label className="radio-label">
            <input 
              type="radio" 
              name="roomRentals" 
              checked={data.hasRoomRentals === true} 
              onChange={() => handleRoomRentalChange(true)}
            />
            Yes
          </label>
          <label className="radio-label">
            <input 
              type="radio" 
              name="roomRentals" 
              checked={data.hasRoomRentals === false} 
              onChange={() => handleRoomRentalChange(false)}
            />
            No
          </label>
        </div>
      </div>

      <button className="btn-next" onClick={onNext}>NEXT</button>
    </div>
  );
};

export default PropertyTypeStep;
