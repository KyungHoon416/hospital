import React, { useEffect, useState } from 'react';
import { useAuth, PageRoute } from '../../context/AuthContext';
import {
  Users,
  Database,
  Globe2,
  FileText,
  CreditCard,
  Shield,
  Plus,
  Menu,
  X,
  Building2,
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

  // Lock background scroll and allow Escape to dismiss while the drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/*
        Rendered outside <header> on purpose: the header's backdrop-blur makes it
        a containing block, which would clip a fixed-position overlay to its box.
      */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-900/40 animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <header className="relative bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 bg-white/95">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <button
            className="flex items-center gap-2.5 group flex-shrink-0 text-left rounded-xl"
            onClick={() => navigate('dashboard')}
            aria-label="홈 대시보드로 이동"
          >
            <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center text-white shadow-sm group-hover:bg-primary-600 transition-colors flex-shrink-0">
              <Globe2 className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-[15px] tracking-tight text-slate-900">
                  GLOBAL MED-CARE
                </span>
                <span className="hidden sm:inline bg-primary-50 text-primary-700 text-[11px] font-bold px-1.5 py-0.5 rounded border border-primary-200">
                  B2B CRM
                </span>
              </div>
              <span className="hidden sm:block text-[11px] text-slate-500 font-medium tracking-tight">
                Foreign Patient &amp; Hospital Data Platform
              </span>
            </div>
          </button>

          {/*
            Desktop navigation. Text only: adding icons here pushed the row past
            the container width, and since the labels can't wrap the overflow slid
            underneath the action buttons. Icons stay in the mobile drawer.
          */}
          <nav className="hidden lg:flex items-center gap-0.5 flex-shrink-0">
            {navItems.map((item) => {
              const isActive = currentPage === item.route;
              return (
                <button
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-2 xl:px-2.5 py-2 rounded-lg text-[13px] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-primary-600 font-bold'
                      : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-2 xl:left-2.5 right-2 xl:right-2.5 -bottom-[13px] h-0.5 rounded-full bg-primary-500" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5 min-w-0">
            {role === 'agency_member' ? (
              <>
                <button
                  onClick={() => navigate('dashboard')}
                  className="hidden 2xl:flex items-center gap-2 p-1 pr-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-colors text-left min-w-0"
                >
                  <div className="w-7 h-7 rounded-lg bg-primary-500 text-white flex items-center justify-center font-bold text-[11px] flex-shrink-0">
                    GM
                  </div>
                  <div className="leading-tight min-w-0">
                    <div className="text-[12px] font-bold text-slate-900 truncate max-w-[110px]">
                      {currentCompany?.name || 'GMCA Korea'}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium truncate">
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
              <>
                <span className="hidden xl:inline text-[12px] font-bold text-slate-700 truncate max-w-[160px]">
                  {currentHospital?.name || '서울대학교병원'}
                </span>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('hospital-profile')}
                >
                  병원 데이터 관리
                </Button>
              </>
            ) : role === 'admin' ? (
              <>
                <span className="hidden xl:inline text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md border border-purple-200">
                  관리자 시스템
                </span>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('admin-review')}
                >
                  심사 대기열
                </Button>
              </>
            ) : (
              <>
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
              </>
            )}
          </div>

          {/* Mobile drawer toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            className="lg:hidden p-2 -mr-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <>
          <div className="lg:hidden relative z-10 border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-dropdown max-h-[calc(100vh-9rem)] overflow-y-auto animate-slide-up">
            <div className="pb-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                메뉴
              </span>
            </div>

            <div className="grid grid-cols-1 gap-1">
              {navItems.map((item) => {
                const isActive = currentPage === item.route;
                return (
                  <button
                    key={item.route}
                    onClick={() => handleNavClick(item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left px-3 py-3 rounded-xl text-sm flex items-center gap-3 transition-colors ${
                      isActive
                        ? 'text-primary-700 bg-primary-50 font-bold'
                        : 'text-slate-700 font-medium hover:bg-slate-50'
                    }`}
                  >
                    <span className={isActive ? 'text-primary-600' : 'text-slate-400'}>
                      {item.icon}
                    </span>
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-4 mt-3 border-t border-slate-100 flex flex-col gap-2">
              {role === 'guest' ? (
                <>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => handleNavClick('business-signup')}
                  >
                    기업회원 가입
                  </Button>
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => handleNavClick('patient-wizard')}
                  >
                    서비스 시작하기
                  </Button>
                </>
              ) : role === 'hospital_member' ? (
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => handleNavClick('hospital-profile')}
                >
                  병원 데이터 관리
                </Button>
              ) : role === 'admin' ? (
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => handleNavClick('admin-review')}
                >
                  심사 대기열
                </Button>
              ) : (
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => handleNavClick('patient-wizard')}
                  leftIcon={<Plus className="w-4 h-4" />}
                >
                  신규 환자 등록
                </Button>
              )}
            </div>
          </div>
        </>
      )}
      </header>
    </>
  );
};
