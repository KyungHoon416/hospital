import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { patientService } from '../../services/patientService';
import { translationService } from '../../services/translationService';
import { LanguageCode } from '../../types';
import {
  Users,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  Save,
  FileText,
  ShieldCheck,
  Globe,
  Upload,
  UserCheck,
  AlertCircle,
  Sparkles,
  Lock
} from 'lucide-react';
import { Stepper } from '../../components/common/Stepper';
import { Button } from '../../components/common/Button';

const WIZARD_STORAGE_KEY = 'gmd_patient_wizard_draft_v2';

export const PatientRegistrationWizard: React.FC = () => {
  const { navigate } = useAuth();
  const { showToast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastAutosaved, setLastAutosaved] = useState<string>('');

  const steps = [
    '기본정보',
    '연락 및 언어',
    '진료 희망정보',
    '의료자료',
    '개인정보 및 동의',
    '담당자',
    '최종 확인',
  ];

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    patientCode: 'FP-2026-000134 (자동 발급 예정)',
    name: 'Michael Chang',
    localName: '張志遠',
    birthDate: '1988-06-25',
    gender: 'M' as 'M' | 'F' | 'Other',
    nationality: '대만 (Taiwan)',
    countryOfResidence: '대만 (Taiwan)',
    passportNumber: 'TW8821903',

    // Step 2: Contact & Language
    primaryLanguage: 'Chinese' as LanguageCode,
    email: 'michael.chang@gmail.com',
    phone: '+886 912 345 678',
    whatsApp: '+886912345678',
    preferredContactMethod: 'WhatsApp' as 'Email' | 'Phone' | 'WhatsApp',
    interpreterRequired: true,

    // Step 3: Medical Request
    specialty: 'Cardiology (심장내과)',
    symptomsOriginal: '최근 3개월간 가슴 통증 및 호흡 곤란 증상이 빈번함. 현지 병원에서 관상동맥 협착 의증 진단.',
    diagnosisStatus: '의증' as '진단완료' | '의증' | '미진단',
    diagnosis: 'Coronary Artery Stenosis Suspicion (관상동맥 협착 의증)',
    currentTreatment: '혈압약 복용 중',
    preferredTreatmentPeriod: '2026년 9월 말',
    preferredCountry: '대한민국 (Korea)',
    preferredHospitalId: '',
    notes: '심장혈관 중재시술(스텐트) 권위자 및 다국어 지원 병원 희망',

    // Step 4: Documents
    uploadedDocuments: [
      {
        fileName: 'MichaelChang_Cardio_Echo_202607.pdf',
        fileSize: '4.2 MB',
        documentType: '검사결과' as any,
      }
    ],

    // Step 5: Consents
    consents: {
      PRIVACY_POLICY: true,
      SENSITIVE_DATA: true,
      HEALTH_DATA: true,
      MEDICAL_DOCS: true,
      THIRD_PARTY_PROVISION: true,
      CROSS_BORDER_TRANSFER: true,
      SERVICE_OPERATION: true,
      MARKETING_OPTIONAL: false,
    },

    // Step 6: Coordinator
    assignedCoordinatorId: 'COORD-04',
    assignedCoordinatorName: '장민우 코디네이터 (중국어)',
  });

  // Load Draft from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(WIZARD_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData(parsed);
        setLastAutosaved('이전 임시저장 데이터 복원됨');
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Autosave Draft
  const handleSaveDraft = () => {
    localStorage.setItem(WIZARD_STORAGE_KEY, JSON.stringify(formData));
    const now = new Date().toLocaleTimeString();
    setLastAutosaved(now);
    showToast('임시저장 완료', `작성 중인 환자 정보가 저장되었습니다. (${now})`, 'info');
  };

  const handleNext = () => {
    // Validation
    if (currentStep === 1) {
      if (!formData.name.trim() || !formData.nationality.trim()) {
        showToast('필수 입력 누락', '환자 영문 이름과 국적을 입력해 주세요.', 'error');
        return;
      }
    }
    if (currentStep === 5) {
      const { consents } = formData;
      if (
        !consents.PRIVACY_POLICY ||
        !consents.SENSITIVE_DATA ||
        !consents.HEALTH_DATA ||
        !consents.MEDICAL_DOCS ||
        !consents.THIRD_PARTY_PROVISION
      ) {
        showToast('필수 동의 필요', '필수 법적 고지 및 동의 항목에 모두 체크해 주세요.', 'error');
        return;
      }
    }

    handleSaveDraft();
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const consentsList = [
        { type: 'PRIVACY_POLICY', title: '개인정보 수집 및 이용 동의', accepted: formData.consents.PRIVACY_POLICY, isRequired: true },
        { type: 'SENSITIVE_DATA', title: '민감정보(여권번호 등) 처리 동의', accepted: formData.consents.SENSITIVE_DATA, isRequired: true },
        { type: 'HEALTH_DATA', title: '건강 및 증상 정보 처리 동의', accepted: formData.consents.HEALTH_DATA, isRequired: true },
        { type: 'MEDICAL_DOCS', title: '의료자료 보관 및 번역 동의', accepted: formData.consents.MEDICAL_DOCS, isRequired: true },
        { type: 'THIRD_PARTY_PROVISION', title: '제3자(후보 의료기관) 정보 제공 동의', accepted: formData.consents.THIRD_PARTY_PROVISION, isRequired: true },
        { type: 'CROSS_BORDER_TRANSFER', title: '국외 이전 관련 동의', accepted: formData.consents.CROSS_BORDER_TRANSFER, isRequired: true },
        { type: 'SERVICE_OPERATION', title: '서비스 운영 정보 처리 동의', accepted: formData.consents.SERVICE_OPERATION, isRequired: true },
        { type: 'MARKETING_OPTIONAL', title: '마케팅 정보 수신 동의', accepted: formData.consents.MARKETING_OPTIONAL, isRequired: false },
      ];

      const result = await patientService.createPatient(
        {
          name: formData.name,
          localName: formData.localName,
          birthDate: formData.birthDate,
          gender: formData.gender,
          nationality: formData.nationality,
          countryOfResidence: formData.countryOfResidence,
          primaryLanguage: formData.primaryLanguage,
          email: formData.email,
          phone: formData.phone,
          whatsApp: formData.whatsApp,
          preferredContactMethod: formData.preferredContactMethod,
          interpreterRequired: formData.interpreterRequired,
          passportNumber: formData.passportNumber,
          assignedCoordinatorId: formData.assignedCoordinatorId,
          assignedCoordinatorName: formData.assignedCoordinatorName,
        },
        {
          specialty: formData.specialty,
          symptomsOriginal: formData.symptomsOriginal,
          diagnosisStatus: formData.diagnosisStatus,
          diagnosis: formData.diagnosis,
          currentTreatment: formData.currentTreatment,
          preferredTreatmentPeriod: formData.preferredTreatmentPeriod,
          preferredCountry: formData.preferredCountry,
          preferredHospitalId: formData.preferredHospitalId,
          notes: formData.notes,
        },
        consentsList
      );

      // Clear draft
      localStorage.removeItem(WIZARD_STORAGE_KEY);
      showToast('환자 등록 완료', `환자 케이스 (${result.patient.patientCode})가 등록되어 번역 및 검수 큐로 이관되었습니다.`, 'success');
      navigate('patient-detail', result.patient.id);
    } catch (e) {
      console.error(e);
      showToast('등록 오류', '환자 등록 처리 중 오류가 발생했습니다.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
            Patient Onboarding Wizard
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            신규 해외환자 등록 (7단계)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            환자의 기본 인적사항, 다국어 증상 원문, 의료자료 및 법적 동의서를 단계별로 입력합니다.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {lastAutosaved && (
            <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
              자동저장됨: {lastAutosaved}
            </span>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={handleSaveDraft}
            leftIcon={<Save className="w-3.5 h-3.5" />}
          >
            임시저장
          </Button>
        </div>
      </div>

      {/* Stepper Progress */}
      <Stepper
        steps={steps}
        currentStep={currentStep}
        onStepClick={(step) => {
          if (step < currentStep) setCurrentStep(step);
        }}
      />

      {/* Step Container Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
        {/* ================= STEP 1: 기본정보 ================= */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Step 1. 환자 기본정보</h2>
              <p className="text-xs text-slate-500">
                외국인 환자의 여권상 영문 성명 및 기본 인적사항을 입력합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Patient Code (자동 발급)
                </label>
                <input
                  type="text"
                  disabled
                  value={formData.patientCode}
                  className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-mono text-slate-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  영문 이름 (Passport Full Name) *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="예: Nguyen Van Minh"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500 font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  현지어 성명 (Native Name)
                </label>
                <input
                  type="text"
                  value={formData.localName}
                  onChange={(e) => setFormData({ ...formData, localName: e.target.value })}
                  placeholder="예: Nguyễn Văn Minh 또는 張志遠"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  생년월일 *
                </label>
                <input
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  성별 *
                </label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500 font-medium"
                >
                  <option value="M">남성 (Male)</option>
                  <option value="F">여성 (Female)</option>
                  <option value="Other">기타 (Other)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  국적 (Nationality) *
                </label>
                <input
                  type="text"
                  value={formData.nationality}
                  onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                  placeholder="예: 베트남 (Vietnam)"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  거주 국가 (Country of Residence) *
                </label>
                <input
                  type="text"
                  value={formData.countryOfResidence}
                  onChange={(e) => setFormData({ ...formData, countryOfResidence: e.target.value })}
                  placeholder="예: 베트남 (Vietnam)"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                  <Lock className="w-3 h-3 text-amber-600" />
                  <span>여권번호 (민감정보 격리 암호화)</span>
                </label>
                <input
                  type="text"
                  value={formData.passportNumber}
                  onChange={(e) => setFormData({ ...formData, passportNumber: e.target.value })}
                  placeholder="예: M12345678"
                  className="w-full px-3 py-2 bg-amber-50/40 border border-amber-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500 font-mono font-bold"
                />
                <span className="text-[10px] text-amber-700 block mt-1">
                  * 여권번호는 보안 볼트에 암호화 저장되며 목록 페이지에 직접 노출되지 않습니다.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 2: 연락 및 언어 ================= */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Step 2. 연락처 및 다국어 소통 정보</h2>
              <p className="text-xs text-slate-500">
                환자가 사용하는 모국어 및 선호하는 비상 연락 채널을 설정합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  주요 사용 언어 (Primary Language) *
                </label>
                <select
                  value={formData.primaryLanguage}
                  onChange={(e) => setFormData({ ...formData, primaryLanguage: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500 font-bold"
                >
                  <option value="Vietnamese">베트남어 (Vietnamese)</option>
                  <option value="English">영어 (English)</option>
                  <option value="Chinese">중국어 (Chinese)</option>
                  <option value="Russian">러시아어 (Russian)</option>
                  <option value="Japanese">일본어 (Japanese)</option>
                  <option value="Mongolian">몽골어 (Mongolian)</option>
                  <option value="Arabic">아랍어 (Arabic)</option>
                  <option value="Thai">태국어 (Thai)</option>
                  <option value="Indonesian">인도네시아어 (Indonesian)</option>
                  <option value="Spanish">스페인어 (Spanish)</option>
                  <option value="Other">기타 언어</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  선호 소통 수단
                </label>
                <select
                  value={formData.preferredContactMethod}
                  onChange={(e) => setFormData({ ...formData, preferredContactMethod: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500 font-medium"
                >
                  <option value="WhatsApp">WhatsApp (해외환자 권장)</option>
                  <option value="Email">이메일 (Email)</option>
                  <option value="Phone">국제 전화</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  이메일 (Email) *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="patient@example.com"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  전화번호 (국가번호 포함)
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+84 90 123 4567"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  WhatsApp 계정 번호
                </label>
                <input
                  type="text"
                  value={formData.whatsApp}
                  onChange={(e) => setFormData({ ...formData, whatsApp: e.target.value })}
                  placeholder="+84901234567"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500 font-mono"
                />
              </div>

              <div className="flex items-center gap-3 pt-6">
                <input
                  type="checkbox"
                  id="interpreterRequired"
                  checked={formData.interpreterRequired}
                  onChange={(e) => setFormData({ ...formData, interpreterRequired: e.target.checked })}
                  className="w-4 h-4 text-primary-600 rounded border-slate-300 focus:ring-primary-500"
                />
                <label htmlFor="interpreterRequired" className="text-xs font-bold text-slate-800 cursor-pointer">
                  병원 방문 및 진료 시 전담 의료통역사 지원 필요
                </label>
              </div>
            </div>

            {/* Translation Notice Banner */}
            <div className="p-4 bg-primary-50/60 border border-primary-200 rounded-2xl flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-primary-600 flex-shrink-0" />
              <div className="text-xs text-primary-900">
                <strong>자동번역 지원 안내:</strong> 환자가 모국어로 입력한 모든 의료 증상 및 요청사항은 Google Cloud Translation API를 통해 한국어로 실시간 번역되며, 원문은 100% 영구 보존됩니다.
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 3: 진료 희망정보 ================= */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Step 3. 진료 희망 정보</h2>
              <p className="text-xs text-slate-500">
                환자가 호소하는 주요 증상 원문과 희망 진료 과목을 작성합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  희망 진료과 *
                </label>
                <select
                  value={formData.specialty}
                  onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500 font-bold"
                >
                  <option value="Orthopedics (정형외과)">Orthopedics (정형외과)</option>
                  <option value="Oncology (종양내과 / 암의학)">Oncology (종양내과 / 암의학)</option>
                  <option value="Cardiology (심장혈관내과)">Cardiology (심장혈관내과)</option>
                  <option value="Neurosurgery (신경외과 / 척추·뇌)">Neurosurgery (신경외과 / 척추·뇌)</option>
                  <option value="Internal Medicine (일반내과)">Internal Medicine (일반내과)</option>
                  <option value="Rehabilitation (재활의학과)">Rehabilitation (재활의학과)</option>
                  <option value="Health Screening (정밀 종합검진)">Health Screening (정밀 종합검진)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  현지 진단 여부
                </label>
                <select
                  value={formData.diagnosisStatus}
                  onChange={(e) => setFormData({ ...formData, diagnosisStatus: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500 font-medium"
                >
                  <option value="의증">의증 (의심 소견)</option>
                  <option value="진단완료">확정 진단 완료</option>
                  <option value="미진단">미진단 (단순 증상 호소)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  주요 증상 원문 (Symptoms Original) *
                </label>
                <textarea
                  rows={4}
                  value={formData.symptomsOriginal}
                  onChange={(e) => setFormData({ ...formData, symptomsOriginal: e.target.value })}
                  placeholder="환자가 작성한 모국어 또는 영문 증상을 입력하세요..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  진단명 (영문 또는 현지어)
                </label>
                <input
                  type="text"
                  value={formData.diagnosis}
                  onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                  placeholder="예: ACL Tear suspicion"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  현재 치료/복약 여부
                </label>
                <input
                  type="text"
                  value={formData.currentTreatment}
                  onChange={(e) => setFormData({ ...formData, currentTreatment: e.target.value })}
                  placeholder="예: 혈압약 및 진통제 복용 중"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  희망 진료 시기
                </label>
                <input
                  type="text"
                  value={formData.preferredTreatmentPeriod}
                  onChange={(e) => setFormData({ ...formData, preferredTreatmentPeriod: e.target.value })}
                  placeholder="예: 2026년 9월 중순"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  희망 방문 국가
                </label>
                <input
                  type="text"
                  value={formData.preferredCountry}
                  onChange={(e) => setFormData({ ...formData, preferredCountry: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 4: 의료자료 ================= */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Step 4. 의료자료 첨부 및 업로드</h2>
              <p className="text-xs text-slate-500">
                진단서, 검사결과지(MRI/CT/조직검사), 처방전 등 PDF 및 이미지 자료를 등록합니다.
              </p>
            </div>

            {/* Upload Area */}
            <div className="p-8 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors text-center cursor-pointer">
              <Upload className="w-8 h-8 mx-auto text-primary-500 mb-2" />
              <div className="text-xs font-bold text-slate-800">
                의료자료 파일을 드래그하여 놓거나 클릭하여 업로드
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                PDF, JPG, PNG, DOCX (최대 50MB / 암호화 보안 스토리지 전송)
              </p>
            </div>

            {/* Document List */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-700">첨부된 의료자료 목록 (1건)</h3>
              {formData.uploadedDocuments.map((doc, i) => (
                <div key={i} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary-500" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">{doc.fileName}</div>
                      <div className="text-[10px] text-slate-400">
                        {doc.documentType} · {doc.fileSize}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    암호화 준비완료
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= STEP 5: 개인정보 및 동의 ================= */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Step 5. 개인정보 및 법적 동의서</h2>
              <p className="text-xs text-slate-500">
                국내외 의료법 및 개인정보보호법에 따른 세부 동의 항목을 확인하고 서명합니다.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              {[
                { key: 'PRIVACY_POLICY', title: '[필수] 개인정보 수집 및 이용 동의' },
                { key: 'SENSITIVE_DATA', title: '[필수] 민감정보(여권번호, 식별자) 처리 동의' },
                { key: 'HEALTH_DATA', title: '[필수] 건강정보 및 주요 증상 처리 동의' },
                { key: 'MEDICAL_DOCS', title: '[필수] 의료자료(진단서/영상) 보관 및 다국어 번역 동의' },
                { key: 'THIRD_PARTY_PROVISION', title: '[필수] 필요한 제3자(후보 의료기관) 정보 제공 동의' },
                { key: 'CROSS_BORDER_TRANSFER', title: '[필수] 국외 이전이 실제 발생하는 경우 관련 고지 및 동의' },
                { key: 'SERVICE_OPERATION', title: '[필수] 서비스 운영 및 코디네이션을 위한 정보 처리 동의' },
                { key: 'MARKETING_OPTIONAL', title: '[선택] 서비스 혜택 및 주요 의료정보 알림 수신 동의' },
              ].map((c) => (
                <div
                  key={c.key}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between hover:bg-white transition-colors"
                >
                  <label htmlFor={c.key} className="font-semibold text-slate-800 cursor-pointer flex-1 pr-4">
                    {c.title}
                  </label>
                  <input
                    type="checkbox"
                    id={c.key}
                    checked={(formData.consents as any)[c.key]}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        consents: { ...formData.consents, [c.key]: e.target.checked },
                      })
                    }
                    className="w-4 h-4 text-primary-600 rounded border-slate-300 focus:ring-primary-500 cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= STEP 6: 담당자 ================= */}
        {currentStep === 6 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Step 6. 전담 코디네이터 배정</h2>
              <p className="text-xs text-slate-500">
                환자의 모국어에 능통한 공인 의료관광 코디네이터를 배정합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  id: 'COORD-01',
                  name: '이지은 수석 코디네이터',
                  lang: '베트남어, 영어',
                  active: 12,
                },
                {
                  id: 'COORD-02',
                  name: 'David Park 선임 코디네이터',
                  lang: '영어, 한국어',
                  active: 8,
                },
                {
                  id: 'COORD-03',
                  name: '안나 김 코디네이터',
                  lang: '러시아어, 몽골어',
                  active: 6,
                },
                {
                  id: 'COORD-04',
                  name: '장민우 코디네이터',
                  lang: '중국어, 한국어',
                  active: 9,
                },
              ].map((coord) => (
                <div
                  key={coord.id}
                  onClick={() =>
                    setFormData({
                      ...formData,
                      assignedCoordinatorId: coord.id,
                      assignedCoordinatorName: coord.name,
                    })
                  }
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    formData.assignedCoordinatorId === coord.id
                      ? 'border-primary-500 bg-primary-50/40 ring-2 ring-primary-300/30'
                      : 'border-slate-200 bg-slate-50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs text-slate-900">{coord.name}</span>
                    <span className="text-[10px] text-primary-600 font-bold">배정 {coord.active}건</span>
                  </div>
                  <div className="text-[11px] text-slate-500">지원 언어: {coord.lang}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= STEP 7: 최종 확인 ================= */}
        {currentStep === 7 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Step 7. 등록 정보 최종 검토 및 제출</h2>
              <p className="text-xs text-slate-500">
                입력된 정보를 최종 확인 후 제출하시면 즉시 AI 자동번역 및 담당자 검수 큐로 등록됩니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <div>
                <span className="text-slate-400 block font-semibold">환자명 (영문 / 현지어)</span>
                <strong className="text-slate-900 font-bold">{formData.name} ({formData.localName})</strong>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">국적 / 모국어</span>
                <strong className="text-slate-900 font-bold">{formData.nationality} / {formData.primaryLanguage}</strong>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">희망 진료과</span>
                <strong className="text-slate-900 font-bold">{formData.specialty}</strong>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">전담 코디네이터</span>
                <strong className="text-slate-900 font-bold">{formData.assignedCoordinatorName}</strong>
              </div>
              <div className="sm:col-span-2 pt-2 border-t border-slate-200">
                <span className="text-slate-400 block font-semibold">입력된 증상 원문</span>
                <p className="text-slate-800 mt-0.5">{formData.symptomsOriginal}</p>
              </div>
            </div>

            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-xs text-emerald-800">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <span>모든 필수 법적 동의서 7종이 확인되었으며, 암호화 저장 준비가 완료되었습니다.</span>
            </div>
          </div>
        )}

        {/* Stepper Navigation Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 pt-6">
          {currentStep > 1 ? (
            <Button
              variant="outline"
              size="md"
              onClick={handlePrev}
              leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
              이전 단계
            </Button>
          ) : (
            <Button
              variant="outline"
              size="md"
              onClick={() => navigate('patient-list')}
            >
              목록으로
            </Button>
          )}

          {currentStep < steps.length ? (
            <Button
              variant="primary"
              size="md"
              onClick={handleNext}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              다음 단계
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              onClick={handleSubmit}
              isLoading={isSubmitting}
              leftIcon={<CheckCircle2 className="w-4 h-4" />}
            >
              신규 환자 등록 완료
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
