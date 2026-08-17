import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Building, UserCheck, ArrowRight, ShieldCheck, Database, Check } from 'lucide-react';
import { Button } from '../../components/common/Button';

export const MemberTypeSelectPage: React.FC = () => {
  const { navigate, setRole } = useAuth();

  const handleSelectHospital = () => {
    navigate('hospital-wizard');
  };

  const handleSelectBusiness = () => {
    navigate('business-signup');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center space-y-3 mb-12">
        <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
          Step 1 · Member Type
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          회원 유형을 선택하세요
        </h1>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          가입 목적에 맞는 회원 유형을 선택하여 맞춤화된 서비스와 권한을 이용하세요.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card 1: Hospital Member */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 hover:border-primary-500 p-8 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between group">
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-primary-50 text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-colors flex items-center justify-center font-bold">
              <Building className="w-7 h-7" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1 text-[11px] font-bold text-primary-700 bg-primary-50 px-2 py-0.5 rounded-md mb-1.5">
                의료기관 관계자
              </div>
              <h2 className="text-2xl font-bold text-slate-900">병원 회원</h2>
              <p className="text-xs text-slate-500 mt-1">
                병원 정보를 직접 등록하고 관리합니다.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>병원 신규 프로필 등록 및 공식 인증 마크 획득</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>기존 수집된 병원 프로필 소유권 인증 (Claim)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>병상, 진료과, 장비, 국제진료 정보 변경 및 이력 관리</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>항목별 공개/기업공개/비공개 권한 설정</span>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={handleSelectHospital}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              병원 회원으로 가입
            </Button>
          </div>
        </div>

        {/* Card 2: Business Member */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 hover:border-slate-800 p-8 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between group">
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-800 group-hover:bg-slate-900 group-hover:text-white transition-colors flex items-center justify-center font-bold">
              <UserCheck className="w-7 h-7" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md mb-1.5">
                기업 / 기관 고객
              </div>
              <h2 className="text-2xl font-bold text-slate-900">기업 회원</h2>
              <p className="text-xs text-slate-500 mt-1">
                글로벌 의료기관 데이터를 검색하고 활용합니다.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span>35개국 12만개 의료기관 다차원 상세 검색 및 필터링</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span>맞춤형 Custom Dataset 생성 및 저장 관리</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span>정제된 데이터 Excel / CSV 즉시 내보내기</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span>Enterprise REST API 키 발급 및 실시간 연동</span>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <Button
              variant="outline"
              size="lg"
              className="w-full hover:bg-slate-900 hover:text-white hover:border-slate-900"
              onClick={handleSelectBusiness}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              기업 회원으로 가입
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
