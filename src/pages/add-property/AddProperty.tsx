import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useProperties } from '../../context/PropertyContext';
import AddressStep from './AddressStep';
import PropertyTypeStep from './PropertyTypeStep';
import UnitsStep from './UnitsStep';
import './AddProperty.css';

const AddProperty: React.FC = () => {
  const navigate = useNavigate();
  const { addProperty } = useProperties();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    state: '',
    zip: '',
    propertyType: '',
    hasRoomRentals: false,
    units: [{ unitNumber: '', beds: '', baths: '' }]
  });

  const handleNext = () => {
    setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate(-1);
    }
  };

  const handleSave = () => {
    addProperty(formData);
    navigate('/properties');
  };

  const updateFormData = (data: Partial<typeof formData>) => {
    setFormData({ ...formData, ...data });
  };

  return (
    <div className="add-property-container">
      <div className="back-link" onClick={handleBack}>
        <ArrowLeft size={16} />
        BACK
      </div>

      <div className="step-card">
        {step === 1 && (
          <AddressStep 
            data={formData} 
            updateData={updateFormData} 
            onNext={handleNext} 
          />
        )}
        {step === 2 && (
          <PropertyTypeStep 
            data={formData} 
            updateData={updateFormData} 
            onNext={handleNext} 
          />
        )}
        {step === 3 && (
          <UnitsStep 
            data={formData} 
            updateData={updateFormData} 
            onSave={handleSave} 
          />
        )}
      </div>
    </div>
  );
};

export default AddProperty;
