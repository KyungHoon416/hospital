import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { hospitalService } from '../../services/hospitalService';
import { Hospital } from '../../types';
import {
  Search,
  Building,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Upload,
  FileText,
  ArrowRight,
  AlertCircle,
  Clock,
  Sparkles
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';

export const HospitalClaimPage: React.FC = () => {
  const { navigate, refreshData } = useAuth();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [claimStep, setClaimStep] = useState<'search' | 'form' | 'success'>('search');

  // Claim Form State
  const [managerName, setManagerName] = useState('');
  const [department, setDepartment] = useState('의료정보관리팀 / 기획실');
  const [position, setPosition] = useState('수석 매니저');
  const [businessEmail, setBusinessEmail] = useState('');
  const [businessPhone, setBusinessPhone] = useState('');
  const [proofFile, setProofFile] = useState<string | null>('재직증명서_및_인가증빙.pdf');

  const searchResults = searchQuery.trim()
    ? hospitalService.getHospitals({ query: searchQuery })
    : hospitalService.getHospitals().slice(0, 4);

  const handleSelectHospital = (h: Hospital) => {
    setSelectedHospital(h);
    setClaimStep('form');
  };

  const handleSubmitClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHospital) return;

    if (!managerName.trim() || !businessEmail.trim()) {
      showToast('필수값 확인', '담당자 성명과 업무용 이메일을 입력해주세요.', 'warning');
      return;
    }

    hospitalService.submitClaim({
      hospitalId: selectedHospital.id,
      hospitalName: selectedHospital.name,
      country: selectedHospital.country,
      city: selectedHospital.city,
      managerName,
      managerDepartment: department,
      managerPosition: position,
      businessEmail,
      businessPhone: businessPhone || '02-0000-0000',
      proofDocumentName: proofFile || 'hospital_auth_doc.pdf',
    });

    refreshData();
    setClaimStep('success');
    showToast('소유권 인증 신청 완료', '관리자 심사팀으로 재직 증빙 서류가 제출되었습니다.', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
          Hospital Profile Claim Flow
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          병원 프로필 소유권 인증 (Claim)
        </h1>
        <p className="text-sm text-slate-500">
          공공 데이터로 사전 등록된 병원 프로필을 찾고, 기관 담당자 권한을 인증받아 직접 관리하세요.
        </p>
      </div>

      {/* STEP: Search existing hospital */}
      {claimStep === 'search' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Search className="w-5 h-5 text-primary-500" />
              1. 소유권을 인증할 병원 검색
            </h2>

            <div className="relative">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="병원명을 입력하세요 (예: 오사카대학, 서울대, Mayo, Charite, SGH)"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
              />
            </div>
          </div>

          {/* Results list */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
              검색된 병원 목록 ({searchResults.length}건)
            </h3>

            <div className="grid grid-cols-1 gap-3">
              {searchResults.map((h) => (
                <div
                  key={h.id}
                  className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-primary-300 hover:shadow-card-hover transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={h.verificationStatus} />
                      <span className="text-xs font-bold text-slate-400">ID: {h.id}</span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900">{h.name}</h4>
                    <p className="text-xs text-slate-500">
                      {h.englishName} • {h.country}, {h.city} • {h.hospitalType} • {h.beds} 병상
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-2">
                    <div className="text-xs text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 font-medium">
                      이미 등록된 병원입니다.
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleSelectHospital(h)}
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      이 병원의 관리자이신가요? 소유권 인증
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP: Enter Manager Info & Upload Proof */}
      {claimStep === 'form' && selectedHospital && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
                Target Hospital
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                {selectedHospital.name} ({selectedHospital.englishName})
              </h2>
              <p className="text-xs text-slate-500">
                {selectedHospital.country}, {selectedHospital.city} • {selectedHospital.address}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setClaimStep('search')}
            >
              다른 병원 선택
            </Button>
          </div>

          {/* Manager Privacy Banner */}
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-300 text-amber-950 flex items-start gap-3">
            <Lock className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <strong className="block font-bold">담당자 정보 보안 격리 보장</strong>
              <p className="text-amber-900 leading-relaxed">
                제출하시는 재직 정보와 증빙 서류는 <strong>소유권 심사 전담 관리자만 열람</strong>하며,
                공개 병원 DB 및 외부 기업 회원에게 일체 공개되지 않습니다.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmitClaim} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  담당자 성명 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={managerName}
                  onChange={(e) => setManagerName(e.target.value)}
                  placeholder="예: 홍길동"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  소속 부서 및 직급
                </label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="예: 의료정보팀 / 팀장"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  병원 업무용 이메일 <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
                  placeholder="manager@hospital-domain.org"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
                <span className="text-[11px] text-slate-400 mt-1 block">
                  * 병원 공식 도메인 계정으로 신청 시 우선 심사됩니다.
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  직통 연락처
                </label>
                <input
                  type="text"
                  value={businessPhone}
                  onChange={(e) => setBusinessPhone(e.target.value)}
                  placeholder="02-1234-5678"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>
            </div>

            {/* Proof Document Upload */}
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                권한 증빙 서류 (재직증명서 / 사업자등록증 사본 / 위임장 등)
              </label>
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-5 h-5 text-primary-500" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">{proofFile}</div>
                    <div className="text-[11px] text-slate-500">2.8 MB • PDF</div>
                  </div>
                </div>
                <span className="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                  준비 완료
                </span>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setClaimStep('search')}
              >
                이전
              </Button>
              <Button
                type="submit"
                variant="primary"
                rightIcon={<ShieldCheck className="w-4 h-4" />}
              >
                소유권 인증 신청서 제출
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* STEP: Success Result */}
      {claimStep === 'success' && selectedHospital && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-8 text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
              <Clock className="w-3.5 h-3.5" /> 심사 접수 완료 (Review Pending)
            </span>
            <h2 className="text-2xl font-bold text-slate-900">
              {selectedHospital.name} 소유권 인증 신청 완료
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              관리자 심사팀에서 제출해주신 재직 서류 및 병원 공식 연락처 확인을 진행합니다.
              심사가 승인되면 병원 프로필 편집 권한이 부여됩니다.
            </p>
          </div>

          <div className="pt-4 flex items-center justify-center gap-3">
            <Button
              variant="outline"
              onClick={() => {
                setClaimStep('search');
                setSelectedHospital(null);
              }}
            >
              추가 병원 인증하기
            </Button>
            <Button
              variant="primary"
              onClick={() => navigate('hospital-search')}
            >
              병원 데이터베이스 검색으로 이동
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
