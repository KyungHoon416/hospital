import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { hospitalService } from '../../services/hospitalService';
import { Hospital, VisibilityLevel } from '../../types';
import {
  Building,
  Activity,
  Globe2,
  ShieldCheck,
  Eye,
  History,
  FileEdit,
  Save,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Lock,
  Upload,
  Sparkles
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { StatusBadge, VisibilityBadge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';

export const HospitalProfileManagePage: React.FC = () => {
  const { currentHospital, currentManager, navigate, refreshData } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'basic' | 'medical' | 'international' | 'cert' | 'visibility'>('basic');
  const [isEditMode, setIsEditMode] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [pendingFieldChange, setPendingFieldChange] = useState<{ field: string; label: string; oldValue: string; newValue: string } | null>(null);

  const hospital = currentHospital || {
    id: 'HSP-0001',
    name: '서울대학교병원',
    englishName: 'Seoul National University Hospital',
    country: '대한민국',
    city: '서울',
    address: '서울특별시 종로구 대학로 101',
    phone: '+82 02-2072-2114',
    email: 'contact@snuh.org',
    website: 'http://www.snuh.org',
    beds: 1782,
    hospitalType: '대학병원' as const,
    specialties: ['Internal Medicine', 'Cardiology', 'Neurosurgery', 'Oncology', 'Orthopedics', 'Rehabilitation'],
    facilities: {
      icu: true,
      emergencyRoom: true,
      operatingRoom: true,
      operatingRoomCount: 42,
      mri: true,
      ct: true,
      pet: true,
      screeningCenter: true,
    },
    internationalCare: {
      available: true,
      internationalMedicalCenter: true,
      interpreterService: true,
      internationalInsuranceSupport: true,
      overseasPatientSupport: true,
      supportedLanguages: ['English', 'Chinese', 'Russian', 'Arabic', 'Mongolian'],
    },
    certifications: {
      govRegistrationNumber: 'MOHW-KR-1101-001',
      licenseNumber: 'MED-1985-0012',
      jci: true,
      iso: true,
      isoDetails: 'ISO 9001, ISO 27001',
      otherCertifications: ['보건복지부 상급종합병원 인증'],
    },
    verificationStatus: 'verified' as const,
    verificationScore: 98,
    dataCompleteness: 96,
  };

  // Local edit states
  const [editPhone, setEditPhone] = useState(hospital.phone);
  const [editBeds, setEditBeds] = useState(hospital.beds);
  const [editWebsite, setEditWebsite] = useState(hospital.website);

  const handleRequestChange = (field: string, label: string, oldValue: string, newValue: string) => {
    if (oldValue === newValue) {
      showToast('변경 사항 없음', '이전 값과 동일합니다.', 'info');
      return;
    }

    setPendingFieldChange({ field, label, oldValue, newValue });
    setIsConfirmModalOpen(true);
  };

  const handleConfirmChangeRequest = () => {
    if (!pendingFieldChange) return;

    hospitalService.submitChangeRequest({
      hospitalId: hospital.id,
      hospitalName: hospital.name,
      requestedBy: `${currentManager?.name || '담당자'} (${currentManager?.department || '의료정보팀'})`,
      field: pendingFieldChange.field,
      fieldLabel: pendingFieldChange.label,
      oldValue: pendingFieldChange.oldValue,
      newValue: pendingFieldChange.newValue,
    });

    refreshData();
    setIsConfirmModalOpen(false);
    setIsEditMode(false);
    showToast('변경 심사 요청 완료', '수정 사항이 관리자 검토 큐(Change Request)로 안전하게 접수되었습니다.', 'success');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      {/* Header with Change Request Policy Notice */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Profile Management
            </span>
            <StatusBadge status={hospital.verificationStatus} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            {hospital.name} 프로필 관리 및 수정
          </h1>
          <p className="text-xs text-slate-500">
            공식 인증된 병원 데이터의 무결성을 위해, 승인된 항목 수정 시 관리자 검토를 거쳐 반영됩니다.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('hospital-change-history')}
            leftIcon={<History className="w-4 h-4" />}
          >
            변경 요청 이력 보기
          </Button>
          <Button
            variant={isEditMode ? 'secondary' : 'primary'}
            size="sm"
            onClick={() => setIsEditMode(!isEditMode)}
            leftIcon={<FileEdit className="w-4 h-4" />}
          >
            {isEditMode ? '수정 취소' : '정보 수정하기'}
          </Button>
        </div>
      </div>

      {/* Edit Mode Warning Banner */}
      {isEditMode && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 flex items-start gap-3 animate-in fade-in">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <strong className="block font-bold">변경 승인 프로세스 안내 (Zero Direct Overwrite)</strong>
            <p className="text-amber-900 leading-relaxed">
              의료기관 공인 데이터의 신뢰도 유지를 위해, 수정한 내용은 즉시 공개 DB를 덮어쓰지 않고
              <strong>[관리자 심사 대기(Review Requested)]</strong> 상태로 전환됩니다. 관리자 원본 대조 후 즉시 라이브 DB에 반영됩니다.
            </p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
        <div className="flex border-b border-slate-200 overflow-x-auto bg-slate-50/50">
          {[
            { key: 'basic', label: '기본정보', icon: <Building className="w-4 h-4" /> },
            { key: 'medical', label: '의료서비스 및 병상', icon: <Activity className="w-4 h-4" /> },
            { key: 'international', label: '국제진료 인프라', icon: <Globe2 className="w-4 h-4" /> },
            { key: 'cert', label: '인증 및 인허가', icon: <ShieldCheck className="w-4 h-4" /> },
            { key: 'visibility', label: '공개범위 설정', icon: <Eye className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-5 py-3.5 text-xs font-bold flex items-center gap-2 border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab.key
                  ? 'border-primary-500 text-primary-600 bg-white'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="p-6 sm:p-8">
          {/* TAB 1: Basic Info */}
          {activeTab === 'basic' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">병원 국문명</label>
                  <div className="font-bold text-slate-900">{hospital.name}</div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">영문 병원명</label>
                  <div className="text-slate-800">{hospital.englishName}</div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">국가 및 도시</label>
                  <div className="text-slate-800">{hospital.country}, {hospital.city}</div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">병원 유형</label>
                  <div className="text-slate-800 font-semibold">{hospital.hospitalType}</div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-500 mb-1">공식 도로명 주소</label>
                  <div className="text-slate-800">{hospital.address}</div>
                </div>

                {/* Editable Representative Phone */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-700">대표전화 번호</label>
                    <VisibilityBadge level="PUBLIC" />
                  </div>
                  {isEditMode ? (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="w-full text-xs px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary-500 font-bold"
                      />
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleRequestChange('phone', '대표전화', hospital.phone, editPhone)}
                      >
                        변경 요청
                      </Button>
                    </div>
                  ) : (
                    <div className="text-sm font-bold text-slate-900">{hospital.phone}</div>
                  )}
                </div>

                {/* Editable Website */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-700">공식 홈페이지</label>
                    <VisibilityBadge level="PUBLIC" />
                  </div>
                  {isEditMode ? (
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={editWebsite}
                        onChange={(e) => setEditWebsite(e.target.value)}
                        className="w-full text-xs px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary-500"
                      />
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleRequestChange('website', '공식 홈페이지', hospital.website, editWebsite)}
                      >
                        변경 요청
                      </Button>
                    </div>
                  ) : (
                    <a
                      href={hospital.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-primary-600 hover:underline break-all"
                    >
                      {hospital.website}
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Medical Services */}
          {activeTab === 'medical' && (
            <div className="space-y-6">
              {/* Editable Beds */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-xs font-bold text-slate-700">총 인가 병상수 (Licensed Beds)</label>
                    <p className="text-[11px] text-slate-500">보건복지부 인가 정식 병상수</p>
                  </div>
                  <VisibilityBadge level="PUBLIC" />
                </div>

                {isEditMode ? (
                  <div className="flex gap-2 items-center max-w-sm">
                    <input
                      type="number"
                      value={editBeds}
                      onChange={(e) => setEditBeds(Number(e.target.value) || 0)}
                      className="w-32 text-sm px-3 py-2 bg-white border border-slate-300 rounded-lg font-bold"
                    />
                    <span className="text-xs text-slate-600 font-bold">병상</span>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => handleRequestChange('beds', '허가 병상수', String(hospital.beds), String(editBeds))}
                    >
                      병상수 변경 요청
                    </Button>
                  </div>
                ) : (
                  <div className="text-xl font-extrabold text-slate-900">{hospital.beds} 병상</div>
                )}
              </div>

              {/* Specialties List */}
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-2">등록된 주요 진료과목</label>
                <div className="flex flex-wrap gap-2">
                  {hospital.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Facilities Status */}
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-2">주요 의료 인프라 및 진단장비</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-400 block text-[10px]">ICU (중환자실)</span>
                    <strong className="text-emerald-700">보유 (운영 중)</strong>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-400 block text-[10px]">응급의료센터 (ER)</span>
                    <strong className="text-emerald-700">보유 (권역응급의료센터)</strong>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-400 block text-[10px]">수술실 (Operating Rooms)</span>
                    <strong className="text-slate-900">{hospital.facilities.operatingRoomCount || 42}실</strong>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-400 block text-[10px]">MRI / CT / PET</span>
                    <strong className="text-emerald-700">전체 보유</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: International Care */}
          {activeTab === 'international' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <span className="text-slate-400 text-[10px] block">국제진료센터 (Center)</span>
                  <strong className="text-slate-900 text-sm">전용 국제진료센터 운영</strong>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <span className="text-slate-400 text-[10px] block">해외보험 직불 결제 (Insurance)</span>
                  <strong className="text-slate-900 text-sm">글로벌 20개 보험사 직불 연계</strong>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-2">지원 가능 외국어</label>
                <div className="flex flex-wrap gap-2">
                  {hospital.internationalCare.supportedLanguages.map((lang) => (
                    <span
                      key={lang}
                      className="px-3 py-1 rounded-lg bg-primary-50 text-primary-700 text-xs font-bold border border-primary-200"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Certifications */}
          {activeTab === 'cert' && (
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <span className="text-slate-400 block text-[10px]">정부 의료기관 등록번호</span>
                  <strong className="text-slate-900 font-mono text-sm">{hospital.certifications.govRegistrationNumber}</strong>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <span className="text-slate-400 block text-[10px]">의료기관 개설허가증 번호</span>
                  <strong className="text-slate-900 font-mono text-sm">{hospital.certifications.licenseNumber}</strong>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-emerald-600" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">JCI 국제 의료기관 인증</h4>
                    <p className="text-slate-500 text-[11px]">Joint Commission International 정식 인증 완료</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                  인증 유지 중
                </span>
              </div>
            </div>
          )}

          {/* TAB 5: Visibility */}
          {activeTab === 'visibility' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500 mb-2">
                각 데이터 필드의 조회 권한을 확인하고 관리합니다.
              </p>
              <div className="space-y-2">
                {[
                  { label: '병원 대표전화', level: 'PUBLIC' as const },
                  { label: '병원 공식 이메일', level: 'BUSINESS_ONLY' as const },
                  { label: '인가 병상수 및 장비', level: 'PUBLIC' as const },
                  { label: '담당자 개인정보 (이름, 직통연락처)', level: 'PRIVATE' as const, locked: true },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50"
                  >
                    <span className="text-xs font-bold text-slate-800">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <VisibilityBadge level={item.level} />
                      {item.locked && <Lock className="w-3.5 h-3.5 text-slate-400" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Change Request Confirmation Modal */}
      <Modal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        title="데이터 변경 심사 요청 확인"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsConfirmModalOpen(false)}>
              취소
            </Button>
            <Button variant="primary" onClick={handleConfirmChangeRequest}>
              변경 심사 요청 접수
            </Button>
          </>
        }
      >
        <div className="space-y-3 text-xs text-slate-600 py-2">
          <p className="font-bold text-slate-900 text-sm">
            [{pendingFieldChange?.label}] 항목의 수정을 요청하시겠습니까?
          </p>
          <div className="p-3 bg-slate-100 rounded-xl space-y-1 font-mono">
            <div><span className="text-slate-400">이전 값:</span> <span className="text-red-600 line-through">{pendingFieldChange?.oldValue}</span></div>
            <div><span className="text-slate-400">변경 요청값:</span> <strong className="text-emerald-700">{pendingFieldChange?.newValue}</strong></div>
          </div>
          <p className="text-slate-500 leading-relaxed">
            요청된 변경 사항은 관리자 검토 큐(Change Request)로 이동하며, 공식 증빙 대조 후 승인 완료 시 라이브 데이터에 반영됩니다.
          </p>
        </div>
      </Modal>
    </div>
  );
};
