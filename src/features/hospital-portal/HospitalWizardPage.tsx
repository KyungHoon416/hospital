import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { hospitalService } from '../../services/hospitalService';
import {
  Building,
  Activity,
  Globe2,
  ShieldCheck,
  UserCheck,
  Eye,
  CheckSquare,
  ArrowRight,
  ArrowLeft,
  Save,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Lock,
  Trash2,
  Sparkles,
  Info
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Stepper } from '../../components/common/Stepper';
import { Modal } from '../../components/common/Modal';
import { HospitalType, VisibilityLevel, VerificationDocument } from '../../types';

const STEPS = [
  { id: 1, title: '기본정보' },
  { id: 2, title: '의료서비스' },
  { id: 3, title: '국제진료' },
  { id: 4, title: '인증정보' },
  { id: 5, title: '담당자' },
  { id: 6, title: '공개범위' },
  { id: 7, title: '검토 및 제출' },
];

const SPECIALTY_OPTIONS = [
  'Internal Medicine',
  'Cardiology',
  'Orthopedics',
  'Neurosurgery',
  'Neurology',
  'Oncology',
  'Dermatology',
  'Plastic Surgery',
  'Dentistry',
  'Ophthalmology',
  'Obstetrics & Gynecology',
  'Rehabilitation',
  'Health Screening',
  'Pediatrics',
  'Psychiatry',
  'Emergency Medicine',
];

const LANGUAGE_OPTIONS = [
  'Korean',
  'English',
  'Chinese',
  'Japanese',
  'Russian',
  'Vietnamese',
  'Arabic',
  'Spanish',
  'Mongolian',
  'French',
  'German',
];

export const HospitalWizardPage: React.FC = () => {
  const { navigate, setRole, refreshData } = useAuth();
  const { showToast } = useToast();

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [submittedHospitalId, setSubmittedHospitalId] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Basic
    name: '',
    englishName: '',
    country: '대한민국',
    city: '',
    address: '',
    addressDetail: '',
    postalCode: '',
    latitude: 37.5665,
    longitude: 126.9780,
    phone: '',
    email: '',
    website: '',
    foundedYear: 2005,
    hospitalType: '종합병원' as HospitalType,

    // Step 2: Medical Services
    specialties: ['Internal Medicine', 'Cardiology'],
    beds: 350,
    facilities: {
      icu: true,
      emergencyRoom: true,
      operatingRoom: true,
      operatingRoomCount: 8,
      mri: true,
      ct: true,
      pet: false,
      screeningCenter: true,
    },

    // Step 3: International Care (Informational)
    internationalCare: {
      available: true,
      internationalMedicalCenter: true,
      interpreterService: true,
      internationalInsuranceSupport: true,
      overseasPatientSupport: true,
      supportedLanguages: ['Korean', 'English'],
    },

    // Step 4: Certifications & Docs
    certifications: {
      govRegistrationNumber: '',
      licenseNumber: '',
      jci: false,
      iso: false,
      isoDetails: '',
      otherCertifications: ['보건복지부 지정 인증기관'],
    },
    documents: [
      {
        id: 'DOC-INIT-1',
        name: '의료기관 개설허가증_스캔본.pdf',
        type: 'license' as const,
        fileName: 'license_sample.pdf',
        fileSize: '2.4 MB',
        uploadedAt: '2026-08-17',
        status: 'uploaded' as const,
      }
    ] as VerificationDocument[],

    // Step 5: Manager Info (Private)
    manager: {
      name: '',
      department: '',
      position: '',
      businessEmail: '',
      businessPhone: '',
      country: '대한민국',
    },

    // Step 6: Visibility
    visibility: {
      phone: 'PUBLIC' as VisibilityLevel,
      email: 'BUSINESS_ONLY' as VisibilityLevel,
      beds: 'PUBLIC' as VisibilityLevel,
      facilities: 'PUBLIC' as VisibilityLevel,
      certifications: 'PUBLIC' as VisibilityLevel,
      internationalCare: 'PUBLIC' as VisibilityLevel,
      managerInfo: 'PRIVATE' as VisibilityLevel, // immutable
    },
  });

  const [specialtySearch, setSpecialtySearch] = useState('');

  // Draft Autosave to LocalStorage
  useEffect(() => {
    const savedDraft = localStorage.getItem('gmd_hospital_reg_draft');
    if (savedDraft) {
      try {
        setFormData((prev) => ({ ...prev, ...JSON.parse(savedDraft) }));
      } catch (e) {
        console.error('Draft load error:', e);
      }
    }
  }, []);

  const handleSaveDraft = () => {
    localStorage.setItem('gmd_hospital_reg_draft', JSON.stringify(formData));
    showToast('임시저장 완료', '작성 중인 병원 등록 정보가 안전하게 임시저장되었습니다.', 'success');
  };

  const handleNextStep = () => {
    // Basic validation per step
    if (currentStep === 1) {
      if (!formData.name.trim()) {
        showToast('필수값 확인', '병원명을 입력해주세요.', 'warning');
        return;
      }
      if (!formData.country.trim() || !formData.city.trim() || !formData.address.trim()) {
        showToast('필수값 확인', '국가, 도시 및 주소를 입력해주세요.', 'warning');
        return;
      }
      if (!formData.phone.trim()) {
        showToast('필수값 확인', '대표 전화번호를 입력해주세요.', 'warning');
        return;
      }
      if (!formData.website.trim()) {
        showToast('필수값 확인', '공식 홈페이지 URL을 입력해주세요.', 'warning');
        return;
      }
    } else if (currentStep === 2) {
      if (formData.specialties.length === 0) {
        showToast('필수값 확인', '최소 1개 이상의 주요 진료과목을 선택해주세요.', 'warning');
        return;
      }
    } else if (currentStep === 5) {
      if (!formData.manager.name.trim() || !formData.manager.businessEmail.trim()) {
        showToast('필수값 확인', '담당자 성명과 업무용 이메일을 입력해주세요.', 'warning');
        return;
      }
    }

    if (currentStep < 7) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFinalSubmit = () => {
    const result = hospitalService.createHospitalRegistration(formData, formData.manager);
    setSubmittedHospitalId(result.hospital.id);
    localStorage.removeItem('gmd_hospital_reg_draft');
    refreshData();
    setIsSubmitModalOpen(false);
    setIsSuccessModalOpen(true);
  };

  const toggleSpecialty = (spec: string) => {
    setFormData((prev) => ({
      ...prev,
      specialties: prev.specialties.includes(spec)
        ? prev.specialties.filter((s) => s !== spec)
        : [...prev.specialties, spec],
    }));
  };

  const toggleLanguage = (lang: string) => {
    setFormData((prev) => ({
      ...prev,
      internationalCare: {
        ...prev.internationalCare,
        supportedLanguages: prev.internationalCare.supportedLanguages.includes(lang)
          ? prev.internationalCare.supportedLanguages.filter((l) => l !== lang)
          : [...prev.internationalCare.supportedLanguages, lang],
      },
    }));
  };

  const handleMockFileUpload = () => {
    const newDoc: VerificationDocument = {
      id: `DOC-${Date.now()}`,
      name: '신규_의료인증서류.pdf',
      type: 'certificate',
      fileName: 'medical_accreditation_2026.pdf',
      fileSize: '3.1 MB',
      uploadedAt: new Date().toISOString().split('T')[0],
      status: 'uploaded',
    };

    setFormData((prev) => ({
      ...prev,
      documents: [...prev.documents, newDoc],
    }));

    showToast('파일 업로드 완료', '증빙 서류가 등록되었습니다. 관리자 심사가 진행됩니다.', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Wizard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
            Hospital Registration Wizard
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            의료기관 정보 등록
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            정확한 기관 정보를 입력하면 공인 검증 심사 후 글로벌 병원 데이터베이스에 등록됩니다.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleSaveDraft}
            leftIcon={<Save className="w-4 h-4" />}
          >
            임시저장
          </Button>
        </div>
      </div>

      {/* Stepper Navigation */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-xs">
        <Stepper
          steps={STEPS}
          currentStep={currentStep}
          onStepClick={(stepId) => setCurrentStep(stepId)}
        />
      </div>

      {/* Wizard Step Body */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-8">
        {/* STEP 1: Hospital Basic Information */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Building className="w-5 h-5 text-primary-500" />
                1. 병원 기본정보
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                의료기관의 공식 명칭, 위치 및 인가 유형을 입력합니다. (* 필수 입력)
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  병원명 (국문) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="예: 서울대학교병원, 연세세브란스병원"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  영문 병원명 (Official English Name)
                </label>
                <input
                  type="text"
                  value={formData.englishName}
                  onChange={(e) => setFormData({ ...formData, englishName: e.target.value })}
                  placeholder="e.g. Seoul National University Hospital"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  국가 (Country) <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                >
                  <option value="대한민국">대한민국 (South Korea)</option>
                  <option value="미국">미국 (USA)</option>
                  <option value="일본">일본 (Japan)</option>
                  <option value="싱가포르">싱가포르 (Singapore)</option>
                  <option value="독일">독일 (Germany)</option>
                  <option value="태국">태국 (Thailand)</option>
                  <option value="영국">영국 (UK)</option>
                  <option value="기타">기타 (Other)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  도시 (City) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="예: 서울, 도쿄, 뉴욕, 싱가포르"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  병원 주소 (Address) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="공식 도로명 주소 또는 표준 영문 주소를 입력하세요"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  상세주소
                </label>
                <input
                  type="text"
                  value={formData.addressDetail}
                  onChange={(e) => setFormData({ ...formData, addressDetail: e.target.value })}
                  placeholder="동/호수, 건물명"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  우편번호 (Postal Code)
                </label>
                <input
                  type="text"
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  placeholder="우편번호"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  대표전화 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+82 02-0000-0000"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  대표 이메일
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="contact@hospital.org"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  공식 홈페이지 URL <span className="text-red-500">*</span>
                </label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="https://www.hospital.org"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  병원 유형 (Hospital Type) <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.hospitalType}
                  onChange={(e) => setFormData({ ...formData, hospitalType: e.target.value as HospitalType })}
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                >
                  <option value="대학병원">대학병원</option>
                  <option value="종합병원">종합병원</option>
                  <option value="전문병원">전문병원</option>
                  <option value="병원">병원</option>
                  <option value="의원 / 클리닉">의원 / 클리닉</option>
                  <option value="재활병원">재활병원</option>
                  <option value="요양병원">요양병원</option>
                  <option value="치과">치과</option>
                  <option value="기타">기타</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Medical Services & Facilities */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary-500" />
                2. 의료서비스 및 시설 정보
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                진료과목, 병상 규모 및 주요 진단/수술 의료 장비 보유 현황을 등록합니다.
              </p>
            </div>

            {/* Specialties Searchable Multi-Select */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700">
                  주요 진료과목 (Specialties Multi-Select) <span className="text-red-500">*</span>
                </label>
                <span className="text-xs text-primary-600 font-semibold">
                  {formData.specialties.length}개 선택됨
                </span>
              </div>

              <input
                type="text"
                value={specialtySearch}
                onChange={(e) => setSpecialtySearch(e.target.value)}
                placeholder="진료과목 검색 (예: Cardio, Oncology, Ortho)"
                className="w-full text-xs px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg mb-3 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SPECIALTY_OPTIONS.filter((s) =>
                  s.toLowerCase().includes(specialtySearch.toLowerCase())
                ).map((spec) => {
                  const isSelected = formData.specialties.includes(spec);
                  return (
                    <button
                      key={spec}
                      type="button"
                      onClick={() => toggleSpecialty(spec)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium border text-left flex items-center justify-between transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-primary-50 border-primary-500 text-primary-700 font-bold'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{spec}</span>
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-primary-600" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Beds and Facilities */}
            <div className="pt-4 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                인가 병상 수 (Total Licensed Beds)
              </label>
              <input
                type="number"
                value={formData.beds}
                onChange={(e) => setFormData({ ...formData, beds: Number(e.target.value) || 0 })}
                className="w-48 text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-bold"
              />
            </div>

            <div className="pt-2">
              <h3 className="text-xs font-bold text-slate-700 mb-3">
                보유 의료시설 및 주요 장비 (Facilities & Equipment)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { key: 'icu', label: '중환자실 (ICU)' },
                  { key: 'emergencyRoom', label: '응급의료센터 (ER)' },
                  { key: 'operatingRoom', label: '수술실 (Operating Room)' },
                  { key: 'screeningCenter', label: '건강검진센터' },
                  { key: 'mri', label: 'MRI 보유' },
                  { key: 'ct', label: 'CT 보유' },
                  { key: 'pet', label: 'PET-CT 보유' },
                ].map((item) => {
                  const isChecked = (formData.facilities as any)[item.key];
                  return (
                    <label
                      key={item.key}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-primary-50/60 border-primary-300 text-primary-900 font-bold'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            facilities: {
                              ...formData.facilities,
                              [item.key]: e.target.checked,
                            },
                          })
                        }
                        className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                      />
                      <span className="text-xs">{item.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: International Medical Services (Informational only) */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-primary-500" />
                3. 국제진료 인프라 정보
              </h2>
              <div className="mt-2 p-3 bg-blue-50/60 border border-blue-200 rounded-xl text-xs text-blue-800 flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>안내:</strong> 본 항목은 B2B 데이터베이스 조회를 위한 <strong>기관 인프라 메타데이터</strong>입니다.
                  환자 예약이나 상담 기능은 일체 제공되지 않습니다.
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { key: 'available', label: '외국인 진료 가능 여부 (International Care Available)' },
                { key: 'internationalMedicalCenter', label: '국제진료센터 전용 시설 보유 (International Medical Center)' },
                { key: 'interpreterService', label: '외국어 의료 통역 지원 인력 보유 (Interpreter Service)' },
                { key: 'internationalInsuranceSupport', label: '해외 민간보험 직불 결제 지원 (International Insurance Support)' },
                { key: 'overseasPatientSupport', label: '해외 기관 협약 및 전담 코디네이션 지원' },
              ].map((item) => {
                const isChecked = (formData.internationalCare as any)[item.key];
                return (
                  <label
                    key={item.key}
                    className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isChecked
                        ? 'bg-primary-50/40 border-primary-300 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-xs font-semibold">{item.label}</span>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          internationalCare: {
                            ...formData.internationalCare,
                            [item.key]: e.target.checked,
                          },
                        })
                      }
                      className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                    />
                  </label>
                );
              })}
            </div>

            {/* Supported Languages */}
            <div className="pt-4 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700 mb-2">
                진료 지원 가능 언어 (Supported Languages)
              </label>
              <div className="flex flex-wrap gap-2">
                {LANGUAGE_OPTIONS.map((lang) => {
                  const isSelected = formData.internationalCare.supportedLanguages.includes(lang);
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => toggleLanguage(lang)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Certification Information & Documents */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary-500" />
                4. 인허가 및 인증 정보 / 증빙 서류
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                정부 인허가 번호 및 국제 인증 정보를 입력하고 증빙 PDF를 업로드합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  정부 의료기관 등록번호 (Gov Registration Number)
                </label>
                <input
                  type="text"
                  value={formData.certifications.govRegistrationNumber}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      certifications: {
                        ...formData.certifications,
                        govRegistrationNumber: e.target.value,
                      },
                    })
                  }
                  placeholder="예: MOHW-KR-1101-001"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  의료기관 개설허가증 번호 (License Number)
                </label>
                <input
                  type="text"
                  value={formData.certifications.licenseNumber}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      certifications: {
                        ...formData.certifications,
                        licenseNumber: e.target.value,
                      },
                    })
                  }
                  placeholder="예: MED-1985-0012"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <label className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={formData.certifications.jci}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      certifications: {
                        ...formData.certifications,
                        jci: e.target.checked,
                      },
                    })
                  }
                  className="w-5 h-5 text-primary-600 rounded"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">JCI 국제 의료기관 인증 보유</h4>
                  <p className="text-[11px] text-slate-500">Joint Commission International</p>
                </div>
              </label>

              <label className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={formData.certifications.iso}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      certifications: {
                        ...formData.certifications,
                        iso: e.target.checked,
                      },
                    })
                  }
                  className="w-5 h-5 text-primary-600 rounded"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">ISO 인증 보유 (ISO 9001, 27001 등)</h4>
                  <p className="text-[11px] text-slate-500">International Organization for Standardization</p>
                </div>
              </label>
            </div>

            {/* Document Upload Component */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-xs font-bold text-slate-800">
                    인증 및 소유권 증빙 서류 업로드
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    의료기관 개설허가증, 사업자등록증 또는 공인 인증서 PDF (최대 10MB)
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleMockFileUpload}
                  leftIcon={<Upload className="w-3.5 h-3.5" />}
                >
                  서류 추가 업로드
                </Button>
              </div>

              <div className="space-y-2">
                {formData.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-primary-500" />
                      <div>
                        <div className="text-xs font-bold text-slate-900">{doc.name}</div>
                        <div className="text-[11px] text-slate-500">
                          {doc.fileName} • {doc.fileSize} • {doc.uploadedAt}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                        심사 대기 (Uploaded)
                      </span>
                      <button
                        onClick={() =>
                          setFormData({
                            ...formData,
                            documents: formData.documents.filter((d) => d.id !== doc.id),
                          })
                        }
                        className="text-slate-400 hover:text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Hospital Manager Information (STRICTLY PRIVATE BANNER) */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-primary-500" />
                5. 병원 관리 담당자 정보 (Private Data)
              </h2>
            </div>

            {/* Critical Privacy Banner */}
            <div className="p-4 rounded-2xl bg-amber-50/80 border-2 border-amber-300 text-amber-950 space-y-1 shadow-xs">
              <div className="flex items-center gap-2 font-bold text-xs">
                <Lock className="w-4 h-4 text-amber-700" />
                <span>담당자 개인정보 비공개 및 데이터 격리 안내</span>
              </div>
              <p className="text-xs text-amber-900 leading-relaxed pl-6">
                담당자 정보는 <strong>병원 소유권 인증 및 플랫폼 서비스 운영 목적</strong>으로만 안전하게 사용되며,
                <strong>공개 병원 DB 및 기업 고객 검색 결과에는 일체 노출되지 않습니다.</strong>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  담당자 성명 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.manager.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      manager: { ...formData.manager, name: e.target.value },
                    })
                  }
                  placeholder="예: 김서연, David Park"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  직급 / 직책 (Position)
                </label>
                <input
                  type="text"
                  value={formData.manager.position}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      manager: { ...formData.manager, position: e.target.value },
                    })
                  }
                  placeholder="예: 팀장, 수석매니저, 원무부장"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  소속 부서 (Department)
                </label>
                <input
                  type="text"
                  value={formData.manager.department}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      manager: { ...formData.manager, department: e.target.value },
                    })
                  }
                  placeholder="예: 의료정보팀, 기획조정실, 대외협력팀"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  업무용 이메일 <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.manager.businessEmail}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      manager: { ...formData.manager, businessEmail: e.target.value },
                    })
                  }
                  placeholder="hospital.manager@snuh.org"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
                <span className="text-[11px] text-slate-400 mt-1 block">
                  * 병원 공식 도메인의 업무용 이메일 권장
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  업무용 직통 전화번호
                </label>
                <input
                  type="text"
                  value={formData.manager.businessPhone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      manager: { ...formData.manager, businessPhone: e.target.value },
                    })
                  }
                  placeholder="02-2072-9901"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  국가
                </label>
                <input
                  type="text"
                  value={formData.manager.country}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      manager: { ...formData.manager, country: e.target.value },
                    })
                  }
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 6: Data Visibility Settings */}
        {currentStep === 6 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Eye className="w-5 h-5 text-primary-500" />
                6. 항목별 데이터 공개 범위 설정
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                등록된 데이터 항목별로 공개(Public), 기업회원 전용(Business Only), 비공개(Private) 레벨을 지정합니다.
              </p>
            </div>

            <div className="space-y-3">
              {[
                { key: 'phone', label: '병원 대표전화', desc: '일반 대표 문의 전화번호' },
                { key: 'email', label: '병원 대표 이메일', desc: '공식 대외협력/원무 이메일' },
                { key: 'beds', label: '허가 병상수 및 수술실 수', desc: '세부 인프라 규모' },
                { key: 'facilities', label: '보유 장비 및 시설 현황', desc: 'ICU, MRI, CT, PET 등' },
                { key: 'certifications', label: '인허가 번호 및 인증 현황', desc: 'JCI, ISO, 등록번호' },
                { key: 'internationalCare', label: '국제진료 지원 인프라', desc: '외국어 지원 및 전담 부서' },
              ].map((item) => {
                const currentLevel = (formData.visibility as any)[item.key] || 'PUBLIC';
                return (
                  <div
                    key={item.key}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-slate-200 bg-white gap-3"
                  >
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{item.label}</h4>
                      <p className="text-[11px] text-slate-500">{item.desc}</p>
                    </div>

                    <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                      {(['PUBLIC', 'BUSINESS_ONLY', 'PRIVATE'] as VisibilityLevel[]).map((level) => {
                        const isSelected = currentLevel === level;
                        return (
                          <button
                            key={level}
                            type="button"
                            onClick={() =>
                              setFormData({
                                ...formData,
                                visibility: {
                                  ...formData.visibility,
                                  [item.key]: level,
                                },
                              })
                            }
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                              isSelected
                                ? level === 'PUBLIC'
                                  ? 'bg-emerald-600 text-white shadow-xs'
                                  : level === 'BUSINESS_ONLY'
                                  ? 'bg-blue-600 text-white shadow-xs'
                                  : 'bg-slate-800 text-white shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {level === 'PUBLIC'
                              ? 'PUBLIC'
                              : level === 'BUSINESS_ONLY'
                              ? 'BUSINESS ONLY'
                              : 'PRIVATE'}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Locked Manager Info Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-amber-200 bg-amber-50/50 gap-3">
                <div>
                  <div className="flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-amber-600" />
                    <h4 className="text-xs font-bold text-amber-950">병원 담당자 개인정보 (이름, 직통연락처, 이메일)</h4>
                  </div>
                  <p className="text-[11px] text-amber-800">
                    보안 및 개인정보 보호 규정에 따라 <strong>항상 PRIVATE으로 고정 격리</strong>됩니다.
                  </p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-slate-800 text-white">
                  LOCKED · PRIVATE
                </span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 7: Review & Submit */}
        {currentStep === 7 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-primary-500" />
                7. 입력 정보 최종 검토 및 인증 요청
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                제출 전 입력된 기관 정보를 확인하세요. 인증 요청 후 관리자 심사를 거쳐 정식 등록됩니다.
              </p>
            </div>

            {/* Summary Cards */}
            <div className="space-y-4 text-xs">
              {/* Basic summary */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-slate-900">기본정보</h4>
                  <button onClick={() => setCurrentStep(1)} className="text-primary-600 font-bold hover:underline">
                    수정
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-slate-700">
                  <div><span className="text-slate-400">병원명:</span> <strong>{formData.name || '-'}</strong></div>
                  <div><span className="text-slate-400">영문명:</span> {formData.englishName || '-'}</div>
                  <div><span className="text-slate-400">유형:</span> {formData.hospitalType}</div>
                  <div><span className="text-slate-400">국가/도시:</span> {formData.country} / {formData.city}</div>
                  <div><span className="text-slate-400">대표전화:</span> {formData.phone}</div>
                  <div><span className="text-slate-400">홈페이지:</span> {formData.website}</div>
                </div>
              </div>

              {/* Medical summary */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-slate-900">의료서비스 및 시설</h4>
                  <button onClick={() => setCurrentStep(2)} className="text-primary-600 font-bold hover:underline">
                    수정
                  </button>
                </div>
                <div className="space-y-2 text-slate-700">
                  <div>
                    <span className="text-slate-400">진료과목:</span> {formData.specialties.join(', ')}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div><span className="text-slate-400">병상수:</span> {formData.beds}개</div>
                    <div><span className="text-slate-400">ICU:</span> {formData.facilities.icu ? '보유' : '미보유'}</div>
                    <div><span className="text-slate-400">응급실:</span> {formData.facilities.emergencyRoom ? '보유' : '미보유'}</div>
                    <div><span className="text-slate-400">수술실:</span> {formData.facilities.operatingRoomCount}개</div>
                  </div>
                </div>
              </div>

              {/* Cert & Doc summary */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-slate-900">인증 정보 및 증빙 서류</h4>
                  <button onClick={() => setCurrentStep(4)} className="text-primary-600 font-bold hover:underline">
                    수정
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 text-slate-700">
                  <div><span className="text-slate-400">정부 등록번호:</span> {formData.certifications.govRegistrationNumber || '미입력'}</div>
                  <div><span className="text-slate-400">JCI 인증:</span> {formData.certifications.jci ? '보유' : '미보유'}</div>
                  <div className="col-span-2">
                    <span className="text-slate-400">업로드 서류 ({formData.documents.length}건):</span>{' '}
                    {formData.documents.map((d) => d.name).join(', ')}
                  </div>
                </div>
              </div>

              {/* Manager info summary */}
              <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/50">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-amber-950 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-amber-700" />
                    담당자 정보 (비공개 관리용)
                  </h4>
                  <button onClick={() => setCurrentStep(5)} className="text-amber-800 font-bold hover:underline">
                    수정
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-amber-900">
                  <div><span className="text-amber-700/70">담당자명:</span> {formData.manager.name}</div>
                  <div><span className="text-amber-700/70">부서/직급:</span> {formData.manager.department} / {formData.manager.position}</div>
                  <div><span className="text-amber-700/70">업무용 이메일:</span> {formData.manager.businessEmail}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Wizard Footer Navigation Controls */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            {currentStep > 1 && (
              <Button
                variant="outline"
                size="md"
                onClick={handlePrevStep}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
              >
                이전 단계
              </Button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              size="md"
              onClick={handleSaveDraft}
              leftIcon={<Save className="w-4 h-4" />}
            >
              임시저장
            </Button>

            {currentStep < 7 ? (
              <Button
                variant="primary"
                size="md"
                onClick={handleNextStep}
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                다음 단계
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                onClick={() => setIsSubmitModalOpen(true)}
                rightIcon={<ShieldCheck className="w-4 h-4" />}
              >
                인증 요청하기
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        title="병원 정보 인증 요청 확인"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsSubmitModalOpen(false)}>
              취소
            </Button>
            <Button variant="primary" onClick={handleFinalSubmit}>
              확인 및 인증 요청
            </Button>
          </>
        }
      >
        <div className="space-y-3 py-2 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">
            입력하신 의료기관 정보를 관리자 검증 센터로 제출하시겠습니까?
          </p>
          <p className="text-xs text-slate-500 leading-relaxed">
            제출된 정보와 첨부 서류는 정부 보건부 DB 및 공식 라이선스 대조 검증을 거친 후
            글로벌 병원 데이터베이스에 정식 반영됩니다. (평균 소요 시간: 1~2 영업일)
          </p>
        </div>
      </Modal>

      {/* Success Modal */}
      <Modal
        isOpen={isSuccessModalOpen}
        onClose={() => {
          setIsSuccessModalOpen(false);
          setRole('hospital_member');
          navigate('hospital-dashboard', submittedHospitalId);
        }}
        title="인증 요청 완료"
        footer={
          <Button
            variant="primary"
            onClick={() => {
              setIsSuccessModalOpen(false);
              setRole('hospital_member');
              navigate('hospital-dashboard', submittedHospitalId);
            }}
          >
            병원 관리자 대시보드로 이동
          </Button>
        }
      >
        <div className="text-center py-4 space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
              상태: 검토 중 (Review Requested)
            </span>
            <h3 className="text-xl font-bold text-slate-900 mt-2">
              성공적으로 인증 요청이 접수되었습니다!
            </h3>
            <p className="text-xs text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
              관리자 검토 후 승인 결과를 알려드립니다. 대시보드에서 검증 진행 상황과 데이터 완성도를 확인하실 수 있습니다.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
};
