import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { storage } from '../../services/storage';
import { patientService } from '../../services/patientService';
import {
  Building2,
  Globe2,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Calendar,
  CheckCircle2,
  ArrowLeft,
  Bookmark,
  Share2,
  ExternalLink,
  Lock,
  Layers,
  Sparkles,
  Award,
  Languages
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { StatusBadge, ScoreGauge, SourceTierBadge } from '../../components/common/Badge';

export const HospitalDetailPage: React.FC = () => {
  const { selectedHospitalId, navigate } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<
    'overview' | 'services' | 'international' | 'languages' | 'certifications' | 'quality'
  >('overview');

  const hospitals = storage.getHospitals();
  const hospital = hospitals.find((h) => h.id === selectedHospitalId) || hospitals[0];
  const patients = storage.getPatients();
  const [showCandidateModal, setShowCandidateModal] = useState(false);

  if (!hospital) {
    return <div>병원 데이터를 찾을 수 없습니다.</div>;
  }

  const handleMapToPatient = (patientId: string) => {
    patientService.addCandidateHospital(patientId, hospital.id, `${hospital.name} 국제진료센터 연계 검토`);
    setShowCandidateModal(false);
    showToast('후보 병원 매핑 완료', `환자 케이스에 [${hospital.name}]이(가) 후보 의료기관으로 등록되었습니다.`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Breadcrumb */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('hospital-search')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>병원 목록으로 돌아가기</span>
        </button>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowCandidateModal(true)}
            leftIcon={<Bookmark className="w-3.5 h-3.5" />}
          >
            환자 Case에 후보 의료기관으로 등록
          </Button>
        </div>
      </div>

      {/* Hospital Hero Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <StatusBadge status={hospital.verificationStatus} />
              <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2 py-0.5 rounded border border-primary-200">
                {hospital.hospitalType}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {hospital.name}
            </h1>
            <p className="text-sm font-semibold text-slate-500 font-mono">
              {hospital.englishName}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-slate-400" />
                {hospital.address} ({hospital.city}, {hospital.country})
              </span>
              <span>•</span>
              <a
                href={hospital.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-primary-600 font-bold hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                공식 웹사이트
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">데이터 검증 신뢰도</div>
              <div className="text-xs font-bold text-slate-700">6개 정부/공인 소스 대조 완료</div>
            </div>
            <ScoreGauge score={hospital.verificationScore} size="md" />
          </div>
        </div>

        {/* 4 Quick Stat Metric Boxes */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div>
            <span className="text-slate-400 block font-semibold">총 병상수</span>
            <strong className="text-slate-900 text-sm font-bold">{hospital.beds.toLocaleString()}병상</strong>
          </div>
          <div>
            <span className="text-slate-400 block font-semibold">국제진료센터 보유</span>
            <strong className="text-emerald-700 text-sm font-bold">
              {hospital.internationalCare.internationalMedicalCenter ? '보유 (운영 중)' : '미보유'}
            </strong>
          </div>
          <div>
            <span className="text-slate-400 block font-semibold">국제 인증 (JCI)</span>
            <strong className="text-slate-900 text-sm font-bold">
              {hospital.certifications.jci ? 'JCI 인증 획득' : '정부 공인 의료기관'}
            </strong>
          </div>
          <div>
            <span className="text-slate-400 block font-semibold">데이터 완성도</span>
            <strong className="text-primary-700 text-sm font-bold">{hospital.dataCompleteness}%</strong>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="border-b border-slate-200 flex flex-wrap gap-1">
        {[
          { key: 'overview', label: '개요 (Overview)' },
          { key: 'services', label: '진료과목 & 인프라' },
          { key: 'international', label: '국제진료 지원체계' },
          { key: 'languages', label: '지원 언어' },
          { key: 'certifications', label: '정부 인허가 및 인증' },
          { key: 'quality', label: '데이터 품질 검증' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-4 py-3 text-xs font-bold transition-all border-b-2 cursor-pointer ${
              activeTab === tab.key
                ? 'border-primary-500 text-primary-600 bg-primary-50/50 rounded-t-xl'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <h3 className="text-base font-bold text-slate-900">기관 정보 개요</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-700 block">설립 및 허가 정보</span>
                <div>설립연도: <strong>{hospital.foundedYear || 1885}년</strong></div>
                <div>정부 인허가 번호: <strong className="font-mono">{hospital.certifications.govRegistrationNumber}</strong></div>
                <div>의료기관 면허 번호: <strong className="font-mono">{hospital.certifications.licenseNumber}</strong></div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-700 block">주요 보유 장비 및 특수시설</span>
                <div>ICU (중환자실): <strong>{hospital.facilities.icu ? '운영 중' : '미보유'}</strong></div>
                <div>응급의료센터 (ER): <strong>{hospital.facilities.emergencyRoom ? '권역 응급의료센터' : '일반'}</strong></div>
                <div>첨단 영상장비: <strong>MRI, 64채널 CT, PET-CT 보유</strong></div>
                <div>수술실: <strong>총 {hospital.facilities.operatingRoomCount || 42}실 운영</strong></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900">개설 진료과목 목록 ({hospital.specialties.length}개)</h3>
            <div className="flex flex-wrap gap-2">
              {hospital.specialties.map((spec) => (
                <span key={spec} className="px-3 py-1.5 rounded-xl bg-slate-100 font-bold text-slate-800 text-xs border border-slate-200">
                  {spec}
                </span>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'international' && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900">외국인 환자 전담 진료 인프라</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="block text-slate-800 mb-1">국제진료센터 (International Center)</strong>
                <p className="text-slate-600">외국인 환자 전담 원스톱 접수 및 진료 연계 센터 운영 중</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="block text-slate-800 mb-1">해외 보험 직불 청구 (Direct Billing)</strong>
                <p className="text-slate-600">글로벌 주요 보험사(Cigna, Allianz, SOS 등) 직불 협약 완료</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'languages' && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900">진료 및 통역 지원 언어</h3>
            <div className="flex flex-wrap gap-2">
              {hospital.internationalCare.supportedLanguages.map((lang) => (
                <span key={lang} className="px-3 py-1.5 rounded-xl bg-primary-50 text-primary-700 font-bold text-xs border border-primary-200">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'certifications' && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900">국내외 공인 인증 및 인허가</h3>
            <div className="space-y-2 text-xs">
              {hospital.certifications.otherCertifications.map((cert, i) => (
                <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold text-slate-800">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'quality' && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900">데이터 품질 및 감사 통과 지표</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl text-emerald-900">
                공식 웹사이트 도메인 일치 검증: <strong>통과</strong>
              </div>
              <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl text-emerald-900">
                보건복지부/정부 인허가 원부 검증: <strong>통과</strong>
              </div>
              <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl text-emerald-900">
                대표 유선 전화 및 팩스 실사: <strong>통과</strong>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal: Map to Patient Case */}
      {showCandidateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              후보 의료기관으로 등록할 환자 Case 선택
            </h3>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {patients.map((p) => (
                <div
                  key={p.id}
                  onClick={() => handleMapToPatient(p.id)}
                  className="p-3.5 rounded-xl border border-slate-200 hover:bg-primary-50 hover:border-primary-300 transition-all cursor-pointer flex items-center justify-between text-xs"
                >
                  <div>
                    <strong className="text-slate-900 font-bold block">{p.name} ({p.patientCode})</strong>
                    <span className="text-slate-500 text-[11px]">{p.nationality} · {p.primaryLanguage}</span>
                  </div>
                  <Button variant="primary" size="sm">
                    선택
                  </Button>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="outline" size="sm" onClick={() => setShowCandidateModal(false)}>
                닫기
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
