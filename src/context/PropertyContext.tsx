import React, { createContext, useState, useContext } from 'react';
import type { ReactNode } from 'react';

export interface Unit {
  unitNumber: string;
  beds: string;
  baths: string;
}

export interface Property {
  id: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  propertyType: string;
  hasRoomRentals: boolean;
  units: Unit[];
}

interface PropertyContextType {
  properties: Property[];
  addProperty: (property: Omit<Property, 'id'>) => void;
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

export const PropertyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>([
    {
      id: '1',
      address: '123 Maple Avenue',
      city: 'Springfield',
      state: 'IL',
      zip: '62704',
      propertyType: 'Single-Family',
      hasRoomRentals: false,
      units: []
    },
    {
      id: '2',
      address: '456 Oak Street, Apt 4B',
      city: 'Chicago',
      state: 'IL',
      zip: '60614',
      propertyType: 'Multi-Family',
      hasRoomRentals: false,
      units: [
        { unitNumber: '4B', beds: '2', baths: '1' }
      ]
    },
    {
      id: '3',
      address: '789 Pine Lane',
      city: 'Evanston',
      state: 'IL',
      zip: '60201',
      propertyType: 'Townhouse',
      hasRoomRentals: true,
      units: [
        { unitNumber: 'Room A', beds: '1', baths: '1' },
        { unitNumber: 'Room B', beds: '1', baths: '1' }
      ]
    }
  ]);

  const addProperty = (property: Omit<Property, 'id'>) => {
    const newProperty = {
      ...property,
      id: Math.random().toString(36).substr(2, 9)
    };
    setProperties([...properties, newProperty]);
  };

  return (
    <PropertyContext.Provider value={{ properties, addProperty }}>
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperties = () => {
  const context = useContext(PropertyContext);
  if (context === undefined) {
    throw new Error('useProperties must be used within a PropertyProvider');
  }
  return context;
};
