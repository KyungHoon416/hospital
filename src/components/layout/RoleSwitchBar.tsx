import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { Building, ShieldCheck, RefreshCw, Users, Globe2 } from 'lucide-react';
import { storage } from '../../services/storage';
import { useToast } from '../../context/ToastContext';

export const RoleSwitchBar: React.FC = () => {
  const { role, setRole, refreshData } = useAuth();
  const { showToast } = useToast();

  const handleResetData = () => {
    if (window.confirm('모든 환자, 번역, 병원 데이터를 초기 목업 상태로 리셋하시겠습니까?')) {
      storage.resetAllToInitial();
      refreshData();
      showToast('초기화 완료', '모든 환자 및 번역 데이터가 초기화되었습니다.', 'info');
    }
  };

  const roles: {
    key: UserRole;
    label: string;
    shortLabel: string;
    icon: React.ReactNode;
    desc: string;
  }[] = [
    {
      key: 'agency_member',
      label: '유치사업자 / 코디네이터',
      shortLabel: '유치사업자',
      icon: <Users className="w-3.5 h-3.5" />,
      desc: '외국인 환자 등록, AI 자동번역 검수, 의료자료 관리, 후보 병원 검토',
    },
    {
      key: 'hospital_member',
      label: '의료기관 회원',
      shortLabel: '의료기관',
      icon: <Building className="w-3.5 h-3.5" />,
      desc: '병원 프로필 관리, 국제진료 인프라, 접수된 케이스 검토',
    },
    {
      key: 'admin',
      label: '통합 관리자',
      shortLabel: '관리자',
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
      desc: '사업자/병원 인증 심사, 번역 사용량 관리, 감사 로그',
    },
    {
      key: 'guest',
      label: '일반 방문자',
      shortLabel: '방문자',
      icon: <Globe2 className="w-3.5 h-3.5" />,
      desc: '서비스 소개 랜딩 페이지, 병원 DB 공개 검색',
    },
  ];

  return (
    <div className="bg-slate-900 text-white text-xs border-b border-slate-800">
      <div className="max-w-7xl mx-auto h-11 px-4 sm:px-6 lg:px-8 flex items-center gap-4">
        {/* Demo mode label — collapses to just the dot indicator on small screens */}
        <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
          <span className="inline-flex items-center gap-1.5 font-bold text-primary-300">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
            데모 역할 전환
          </span>
          <span className="text-slate-500 hidden 2xl:inline">
            권한별 화면을 1클릭으로 전환합니다
          </span>
        </div>

        {/* Role segmented control — scrolls horizontally instead of wrapping */}
        <div
          role="tablist"
          aria-label="데모 역할 전환"
          className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-800/80 overflow-x-auto no-scrollbar flex-1 sm:flex-none sm:ml-auto"
        >
          {roles.map((r) => {
            const isActive = role === r.key;
            return (
              <button
                key={r.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setRole(r.key);
                  showToast('역할 전환', `[${r.label}] 모드로 전환되었습니다.`, 'info');
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-primary-500 text-white font-bold shadow-xs'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/70 font-medium'
                }`}
                title={r.desc}
              >
                {r.icon}
                <span className="lg:hidden">{r.shortLabel}</span>
                <span className="hidden lg:inline">{r.label}</span>
              </button>
            );
          })}
        </div>

        {/* Reset Demo Data */}
        <button
          onClick={handleResetData}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium text-slate-400 hover:text-amber-300 hover:bg-slate-800 transition-colors flex-shrink-0"
          title="테스트 데이터 초기화"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden md:inline">데이터 리셋</span>
        </button>
      </div>
    </div>
  );
};
