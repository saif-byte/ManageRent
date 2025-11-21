import React from 'react';

interface AddressStepProps {
  data: any;
  updateData: (data: any) => void;
  onNext: () => void;
}

const AddressStep: React.FC<AddressStepProps> = ({ data, updateData, onNext }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    updateData({ [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h2 className="step-title">What's the address?</h2>
      <p className="step-subtitle">You'll add unit details in the next step.</p>

      <div className="form-group">
        <label className="form-label">Street Address</label>
        <input 
          type="text" 
          name="address" 
          className="form-input" 
          value={data.address} 
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <div className="form-col">
          <label className="form-label">City</label>
          <input 
            type="text" 
            name="city" 
            className="form-input" 
            value={data.city} 
            onChange={handleChange}
          />
        </div>
        <div className="form-col">
          <label className="form-label">State</label>
          <select 
            name="state" 
            className="form-input" 
            value={data.state} 
            onChange={handleChange}
          >
            <option value="">Select State</option>
            <option value="CA">California</option>
            <option value="NY">New York</option>
            <option value="TX">Texas</option>
            {/* Add more states as needed */}
          </select>
        </div>
        <div className="form-col">
          <label className="form-label">Zip Code</label>
          <input 
            type="text" 
            name="zip" 
            className="form-input" 
            value={data.zip} 
            onChange={handleChange}
          />
        </div>
      </div>

      <button className="btn-next" onClick={onNext}>NEXT</button>
    </div>
  );
};

export default AddressStep;
