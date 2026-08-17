import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserRole, Patient, BusinessCompany, Hospital, HospitalManager } from '../types';
import { storage } from '../services/storage';

export type PageRoute =
  | 'home'
  | 'dashboard'
  | 'patient-list'
  | 'patient-wizard'
  | 'patient-detail'
  | 'hospital-search'
  | 'hospital-detail'
  | 'hospital-wizard'
  | 'hospital-signup'
  | 'hospital-claim'
  | 'hospital-dashboard'
  | 'hospital-profile'
  | 'hospital-change-history'
  | 'translation-history'
  | 'medical-glossary'
  | 'translation-usage'
  | 'documents'
  | 'consent-terms'
  | 'business-signup'
  | 'business-dashboard'
  | 'datasets'
  | 'security'
  | 'pricing'
  | 'data-quality'
  | 'api-docs'
  | 'admin-review'
  | 'member-type';

interface AuthContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  currentPage: PageRoute;
  selectedPatientId: string | null;
  selectedHospitalId: string | null;
  navigate: (page: PageRoute, targetId?: string) => void;
  currentCompany: BusinessCompany | null;
  currentHospital: Hospital | null;
  currentManager: HospitalManager | null;
  refreshData: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>('agency_member');
  const [currentPage, setCurrentPage] = useState<PageRoute>('dashboard');
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>('PAT-0001');
  const [selectedHospitalId, setSelectedHospitalId] = useState<string | null>('HSP-0001');
  const [version, setVersion] = useState<number>(0);

  const refreshData = () => {
    setVersion((v) => v + 1);
  };

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    if (newRole === 'guest') {
      setCurrentPage('home');
    } else if (newRole === 'agency_member') {
      setCurrentPage('dashboard');
    } else if (newRole === 'hospital_member') {
      setCurrentPage('hospital-profile');
    } else if (newRole === 'admin') {
      setCurrentPage('admin-review');
    }
  };

  const navigate = (page: PageRoute, targetId?: string) => {
    if (page === 'patient-detail' && targetId) {
      setSelectedPatientId(targetId);
    } else if (page === 'hospital-detail' && targetId) {
      setSelectedHospitalId(targetId);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const agencies = storage.getAgencies();
  const currentCompany = agencies[0] || null;

  const hospitals = storage.getHospitals();
  const currentHospital = hospitals.find((h) => h.id === selectedHospitalId) || hospitals[0] || null;

  const currentManager: HospitalManager = {
    id: 'MGR-0001',
    hospitalId: currentHospital?.id || 'HSP-0001',
    name: '김진우',
    department: '국제진료센터',
    position: '팀장',
    directPhone: '+82 02-2072-0001',
    email: 'jinwoo.kim@snuh.org',
    verifiedStatus: 'verified',
    registeredAt: '2026-08-01',
  };

  return (
    <AuthContext.Provider
      value={{
        role,
        setRole,
        currentPage,
        selectedPatientId,
        selectedHospitalId,
        navigate,
        currentCompany,
        currentHospital,
        currentManager,
        refreshData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
