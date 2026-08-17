import React, { useState } from 'react';
import { useAuth, PageRoute } from '../../context/AuthContext';
import {
  Users,
  Database,
  Globe2,
  FileText,
  CreditCard,
  Shield,
  Plus,
  Search,
  Menu,
  X,
  Building2,
  BookOpen,
  LayoutDashboard,
  CheckCircle2
} from 'lucide-react';
import { Button } from '../common/Button';

export const Header: React.FC = () => {
  const { role, currentPage, navigate, currentCompany, currentHospital } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; route: PageRoute; icon: React.ReactNode }[] = [
    { label: '서비스 소개', route: 'home', icon: <Building2 className="w-4 h-4" /> },
    { label: '외국인 환자 관리', route: 'patient-list', icon: <Users className="w-4 h-4" /> },
    { label: '글로벌 병원 DB', route: 'hospital-search', icon: <Database className="w-4 h-4" /> },
    { label: 'AI 자동번역', route: 'translation-history', icon: <Globe2 className="w-4 h-4" /> },
    { label: '의료자료 관리', route: 'documents', icon: <FileText className="w-4 h-4" /> },
    { label: '요금제', route: 'pricing', icon: <CreditCard className="w-4 h-4" /> },
    { label: '보안 및 감사', route: 'security', icon: <Shield className="w-4 h-4" /> },
  ];

  const handleNavClick = (route: PageRoute) => {
    navigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-[37px] z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => navigate('dashboard')}
          >
            <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center text-white shadow-sm group-hover:bg-primary-600 transition-colors">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight text-slate-900">
                  GLOBAL MED-CARE
                </span>
                <span className="bg-primary-50 text-primary-700 text-[10px] font-bold px-1.5 py-0.5 rounded border border-primary-200">
                  B2B CRM
                </span>
              </div>
              <span className="text-[10px] text-slate-500 block -mt-1 font-medium tracking-wide">
                Foreign Patient & Hospital Data Platform
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.route;
              return (
                <button
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'text-primary-600 bg-primary-50 font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {role === 'agency_member' ? (
              <>
                <button
                  onClick={() => navigate('dashboard')}
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer text-left"
                >
                  <div className="w-7 h-7 rounded-lg bg-primary-500 text-white flex items-center justify-center font-bold text-xs">
                    GM
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 truncate max-w-[130px]">
                      {currentCompany?.name || 'GMCA Korea'}
                    </div>
                    <div className="text-[10px] text-primary-600 font-medium">
                      이지은 코디네이터
                    </div>
                  </div>
                </button>

                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('patient-wizard')}
                  leftIcon={<Plus className="w-3.5 h-3.5" />}
                >
                  신규 환자 등록
                </Button>
              </>
            ) : role === 'hospital_member' ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-700">
                  {currentHospital?.name || '서울대학교병원'}
                </span>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('hospital-search')}
                >
                  병원 데이터 관리
                </Button>
              </div>
            ) : role === 'admin' ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md border border-purple-200">
                  관리자 시스템
                </span>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('admin-review')}
                >
                  심사 대기열
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('business-signup')}
                >
                  기업회원 가입
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('patient-wizard')}
                >
                  서비스 시작하기
                </Button>
              </div>
            )}
          </div>

          {/* Mobile drawer toggle */}
          <div className="flex xl:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-slate-800" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg">
          <div className="grid grid-cols-1 gap-1">
            {navItems.map((item) => (
              <button
                key={item.route}
                onClick={() => handleNavClick(item.route)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2.5 ${
                  currentPage === item.route
                    ? 'text-primary-600 bg-primary-50 font-bold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            <Button
              variant="primary"
              className="w-full"
              onClick={() => handleNavClick('patient-wizard')}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              신규 환자 등록
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
