import { createContext, useContext, useState } from 'react';

const DataContext = createContext(null);

export const initialData = {
  // Personal Info
  fullName: '',
  dateOfBirth: '',

  placeOfBirth: '',
  age: '',
  height: '',

  bloodGroup: '',
  maritalStatus: 'Never Married',

  // Education & Career
  education: '',
  additionalQualification: '',
  occupation: '',
  company: '',
  monthlyIncome: '',
  // Family Info
  fatherName: '',
  fatherOccupation: '',
  motherName: '',
  motherOccupation: '',
  grandfatherName: '',
  nativePlace: '',
  brotherCount: '',
  sisterCount: '',
  brotherMarried: '',
  sisterMarried: '',
  // Contact
  address: '',
  city: '',
  state: '',
  pincode: '',
  mobile: '',
  alternateMobile: '',
  email: '',
  // About
  hobbies: '',
  languages: '',
  aboutMe: '',
  // Photo
  photo: null,
  // UI
  selectedTemplate: 0,
};

export function DataProvider({ children }) {
  const [data, setData] = useState(initialData);

  const updateField = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const resetData = () => setData(initialData);

  return (
    <DataContext.Provider value={{ data, updateField, resetData, setData }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};
