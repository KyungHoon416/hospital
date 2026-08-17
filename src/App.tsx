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
import { HospitalWizardPage } from './features/hospital-portal/HospitalWizardPage';
import { HospitalClaimPage } from './features/hospital-portal/HospitalClaimPage';
import { HospitalDashboardPage } from './features/hospital-portal/HospitalDashboardPage';
import { HospitalProfileManagePage } from './features/hospital-portal/HospitalProfileManagePage';
import { HospitalChangeHistoryPage } from './features/hospital-portal/HospitalChangeHistoryPage';
import { BusinessSignUpPage } from './features/auth/BusinessSignUpPage';
import { MemberTypeSelectPage } from './features/auth/MemberTypeSelectPage';
import { BusinessDashboardPage } from './features/business-portal/BusinessDashboardPage';
import { DatasetPage } from './features/business-portal/DatasetPage';
import { DataQualityPage } from './features/data-quality/DataQualityPage';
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
      case 'hospital-wizard':
      case 'hospital-signup':
        return <HospitalWizardPage />;
      case 'hospital-claim':
        return <HospitalClaimPage />;
      case 'hospital-dashboard':
        return <HospitalDashboardPage />;
      case 'hospital-profile':
        return <HospitalProfileManagePage />;
      case 'hospital-change-history':
        return <HospitalChangeHistoryPage />;
      case 'business-signup':
        return <BusinessSignUpPage />;
      case 'member-type':
        return <MemberTypeSelectPage />;
      case 'business-dashboard':
        return <BusinessDashboardPage />;
      case 'datasets':
        return <DatasetPage />;
      case 'data-quality':
        return <DataQualityPage />;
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
      {/* Skip link — first stop for keyboard/screen-reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-primary-600 focus:text-white focus:text-sm focus:font-semibold focus:shadow-modal"
      >
        본문 바로가기
      </a>

      {/*
        Demo role switcher + primary nav stick together as one block.
        Keeping them in a single sticky container means the header no longer
        depends on a hardcoded offset that breaks when the bar wraps.
      */}
      <div className="sticky top-0 z-50">
        <RoleSwitchBar />
        <Header />
      </div>

      {/* Main Content Area */}
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      {/* Enterprise Footer */}
      <Footer />
    </div>
  );
};

export default App;
