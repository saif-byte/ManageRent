import React from 'react';
import { Key, Copy } from 'lucide-react';

interface UnitsStepProps {
  data: any;
  updateData: (data: any) => void;
  onSave: () => void;
}

const UnitsStep: React.FC<UnitsStepProps> = ({ data, updateData, onSave }) => {
  const handleUnitChange = (index: number, field: string, value: string) => {
    const newUnits = [...data.units];
    newUnits[index] = { ...newUnits[index], [field]: value };
    updateData({ units: newUnits });
  };

  const addUnit = () => {
    updateData({ units: [...data.units, { unitNumber: '', beds: '', baths: '' }] });
  };

  return (
    <div>
      <div className="unit-header-icon">
        <Key size={20} />
      </div>
      <h2 className="step-title">Add Units</h2>
      <p className="step-subtitle">These details are used to help you identify the rental. It is not connected to Rent Payments or Lease Agreements.</p>

      {data.units.map((unit: any, index: number) => (
        <div key={index} className="unit-card">
          <div className="form-row">
            <div className="form-col">
              <label className="form-label">Unit #</label>
              <input 
                type="text" 
                className="form-input" 
                value={unit.unitNumber}
                onChange={(e) => handleUnitChange(index, 'unitNumber', e.target.value)}
                placeholder="Address 2"
              />
            </div>
            <div className="form-col">
              <label className="form-label">Beds</label>
              <input 
                type="text" 
                className="form-input" 
                value={unit.beds}
                onChange={(e) => handleUnitChange(index, 'beds', e.target.value)}
              />
            </div>
            <div className="form-col">
              <label className="form-label">Baths</label>
              <input 
                type="text" 
                className="form-input" 
                value={unit.baths}
                onChange={(e) => handleUnitChange(index, 'baths', e.target.value)}
              />
            </div>
          </div>
          
          <div className="form-row" style={{ marginTop: '10px', alignItems: 'center' }}>
            <div className="form-col">
              <label className="checkbox-label">
                <input type="checkbox" />
                This unit will have room rentals. <a href="#">Learn more</a>
              </label>
            </div>
            <div className="duplicate-unit">
              <Copy size={14} />
              DUPLICATE UNIT
            </div>
          </div>
        </div>
      ))}

      <button className="btn-add-another" onClick={addUnit}>ADD ANOTHER UNIT</button>

      <button className="btn-next" onClick={onSave}>SAVE</button>
    </div>
  );
};

export default UnitsStep;
