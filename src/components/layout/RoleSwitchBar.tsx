import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { Building2, Building, ShieldCheck, UserCheck, RefreshCw, Users, Globe2 } from 'lucide-react';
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

  const roles: { key: UserRole; label: string; icon: React.ReactNode; badge: string; desc: string }[] = [
    {
      key: 'agency_member',
      label: '유치사업자 / 코디네이터 (GMCA Korea)',
      icon: <Users className="w-4 h-4" />,
      badge: 'CRM Console',
      desc: '외국인 환자 등록, AI 자동번역 검수, 의료자료 관리, 후보 병원 검토',
    },
    {
      key: 'hospital_member',
      label: '의료기관 회원 (서울대병원)',
      icon: <Building className="w-4 h-4" />,
      badge: 'Hospital Portal',
      desc: '병원 프로필 관리, 국제진료 인프라, 접수된 케이스 검토',
    },
    {
      key: 'admin',
      label: '통합 관리자 (Admin)',
      icon: <ShieldCheck className="w-4 h-4" />,
      badge: 'Admin System',
      desc: '사업자/병원 인증 심사, 번역 사용량 관리, 감사 로그',
    },
    {
      key: 'guest',
      label: '일반 방문자 (Public SaaS)',
      icon: <Globe2 className="w-4 h-4" />,
      badge: 'Public',
      desc: '서비스 소개 랜딩 페이지, 병원 DB 공개 검색',
    },
  ];

  return (
    <div className="bg-slate-900 text-white text-xs py-2 px-4 border-b border-slate-800 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-bold px-2 py-0.5 rounded bg-primary-500/20 text-primary-300 border border-primary-500/30">
            <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
            데모 역할 전환
          </span>
          <span className="text-slate-400 hidden lg:inline">
            플랫폼 권한 및 업무 관점을 1클릭으로 전환하여 테스트할 수 있습니다:
          </span>
        </div>

        {/* Role Toggle Buttons */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {roles.map((r) => {
            const isActive = role === r.key;
            return (
              <button
                key={r.key}
                onClick={() => {
                  setRole(r.key);
                  showToast('역할 전환', `[${r.label}] 모드로 전환되었습니다.`, 'info');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-primary-500 text-white shadow-sm ring-2 ring-primary-300/40 font-bold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
                title={r.desc}
              >
                {r.icon}
                <span>{r.label}</span>
              </button>
            );
          })}

          {/* Reset Demo Data Button */}
          <button
            onClick={handleResetData}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-amber-300 hover:bg-slate-700 transition-colors ml-2 cursor-pointer"
            title="테스트 데이터 초기화"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">데이터 리셋</span>
          </button>
        </div>
      </div>
    </div>
  );
};
