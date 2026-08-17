import React from 'react';
import { useAuth, PageRoute } from '../../context/AuthContext';
import { Building2, ShieldCheck, Database, FileCheck, Lock, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigate } = useAuth();

  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800">
      {/* Compliance / Boundary Alert Banner */}
      <div className="bg-slate-950/80 border-b border-slate-800/80 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-slate-300 font-semibold">
            <ShieldCheck className="w-4 h-4 text-primary-400 flex-shrink-0" />
            <span>B2B Global Hospital Database Service Compliance Statement</span>
          </div>
          <p className="text-slate-400 text-[11px] leading-relaxed max-w-3xl">
            본 플랫폼은 의료기관 데이터의 표준화 및 검증을 제공하는 B2B 전문 정보 서비스로,{' '}
            <strong className="text-slate-200">환자 유치, 진료 예약, 환자 상담, 의료 관광 중개 또는 치료 연결 서비스를 일체 제공하지 않습니다.</strong>{' '}
            의료기관 담당자 개인정보는 공공 DB와 완전히 격리되어 보안 보관됩니다.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Col 1: Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center text-white font-bold">
                <Building2 className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-sm text-white tracking-tight">
                GLOBAL MEDICAL DATA
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-sm text-xs">
              검증된 글로벌 의료기관 데이터를 위한 엔터프라이즈 데이터 인텔리전스 플랫폼.
              제약, 의료기기, 디지털 헬스케어, 보험, AI 연구기관을 위한 표준화된 병원 데이터를 제공합니다.
            </p>
            <div className="flex items-center gap-3 pt-2 text-slate-400">
              <div className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700/50">
                <Lock className="w-3 h-3 text-emerald-400" />
                <span className="text-[11px] font-medium text-slate-300">Strict Data Separation</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700/50">
                <FileCheck className="w-3 h-3 text-primary-400" />
                <span className="text-[11px] font-medium text-slate-300">Multi-Tier Verified</span>
              </div>
            </div>
          </div>

          {/* Col 2: Hospital Solutions */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              의료기관 서비스
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => navigate('hospital-wizard')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  병원 신규 등록
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('hospital-claim')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  기존 병원 프로필 소유권 인증
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('hospital-dashboard')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  병원 관리자 대시보드
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('data-quality')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  데이터 검증 가이드라인
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Enterprise Data */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              기업용 데이터 솔루션
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => navigate('hospital-search')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  글로벌 병원 데이터베이스 검색
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('datasets')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  맞춤형 커스텀 Dataset
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('api-docs')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  REST API & 웹훅 가이드
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('pricing')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  엔터프라이즈 요금제
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Trust & Security */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              신뢰 및 보안
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => navigate('data-quality')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  7단계 데이터 검증 프로세스
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('security')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  보안 및 데이터 격리 아키텍처
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('admin-review')}
                  className="hover:text-white transition-colors cursor-pointer text-purple-300 font-semibold"
                >
                  관리자 심사 센터 (Admin)
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p>© 2026 GLOBAL MEDICAL DATA INC. All Rights Reserved. Enterprise B2B Medical Intelligence Platform.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-white cursor-pointer">서비스 이용약관</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">개인정보 처리방침 (데이터 격리 규정)</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">API 서비스 수준 협약(SLA)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
