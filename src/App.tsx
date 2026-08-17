import React from 'react';
import { useAuth } from './context/AuthContext';
import { RoleSwitchBar } from './components/layout/RoleSwitchBar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';

// Pages
import { HomePage } from './features/marketing/HomePage';
import { EnterpriseDashboard } from './features/dashboard/EnterpriseDashboard';
import { PatientListPage } from './features/patients/PatientListPage';
import { PatientRegistrationWizard } from './features/patients/PatientRegistrationWizard';
import { PatientDetailPage } from './features/patients/PatientDetailPage';
import { TranslationHistoryPage } from './features/translations/TranslationHistoryPage';
import { MedicalGlossaryPage } from './features/translations/MedicalGlossaryPage';
import { TranslationCostUsagePage } from './features/translations/TranslationCostUsagePage';
import { MedicalDocumentsPage } from './features/documents/MedicalDocumentsPage';
import { HospitalSearchPage } from './features/hospitals/HospitalSearchPage';
import { HospitalDetailPage } from './features/hospitals/HospitalDetailPage';
import { BusinessSignUpPage } from './features/auth/BusinessSignUpPage';
import { SecurityPage } from './features/security/SecurityPage';
import { PricingPage } from './features/pricing/PricingPage';
import { ApiPage } from './features/api-hub/ApiPage';
import { AdminReviewPage } from './features/admin-portal/AdminReviewPage';

export const App: React.FC = () => {
  const { currentPage } = useAuth();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'dashboard':
        return <EnterpriseDashboard />;
      case 'patient-list':
        return <PatientListPage />;
      case 'patient-wizard':
        return <PatientRegistrationWizard />;
      case 'patient-detail':
        return <PatientDetailPage />;
      case 'translation-history':
        return <TranslationHistoryPage />;
      case 'medical-glossary':
        return <MedicalGlossaryPage />;
      case 'translation-usage':
        return <TranslationCostUsagePage />;
      case 'documents':
        return <MedicalDocumentsPage />;
      case 'hospital-search':
        return <HospitalSearchPage />;
      case 'hospital-detail':
        return <HospitalDetailPage />;
      case 'business-signup':
        return <BusinessSignUpPage />;
      case 'security':
        return <SecurityPage />;
      case 'pricing':
        return <PricingPage />;
      case 'api-docs':
        return <ApiPage />;
      case 'admin-review':
        return <AdminReviewPage />;
      default:
        return <EnterpriseDashboard />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-slate-900 selection:bg-primary-100 selection:text-primary-900 font-sans">
      {/* Top Demo Role Switcher */}
      <RoleSwitchBar />

      {/* Main Header Navigation */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1">
        {renderPage()}
      </main>

      {/* Enterprise Footer */}
      <Footer />
    </div>
  );
};

export default App;
