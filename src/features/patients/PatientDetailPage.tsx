import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { patientService } from '../../services/patientService';
import { translationService } from '../../services/translationService';
import { auditService } from '../../services/auditService';
import { PatientCaseStatus } from '../../types';
import {
  Users,
  Calendar,
  Globe,
  Phone,
  Mail,
  ShieldCheck,
  Building,
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Download,
  Plus,
  Trash2,
  ExternalLink,
  Lock,
  Eye,
  EyeOff,
  History,
  MessageSquare,
  Sparkles,
  ChevronRight,
  Shield
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import {
  PatientCaseStatusBadge,
  TranslationStatusBadge,
  LanguageBadge,
  PATIENT_CASE_STATUS_META,
} from '../../components/common/Badge';
import { Tabs } from '../../components/common/Tabs';
import { Modal } from '../../components/common/Modal';
import { TranslationCard } from '../../components/translation/TranslationCard';
import { MaskedField } from '../../components/common/MaskedField';
import { storage } from '../../services/storage';

const CASE_STATUS_ORDER: PatientCaseStatus[] = [
  'REGISTERED',
  'DOCUMENT_REQUIRED',
  'TRANSLATING',
  'REVIEWING',
  'HOSPITAL_REVIEW',
  'ADDITIONAL_DOCUMENT_REQUIRED',
  'IN_PROGRESS',
  'COMPLETED',
];

export const PatientDetailPage: React.FC = () => {
  const { selectedPatientId, navigate } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<
    'overview' | 'medical' | 'documents' | 'translations' | 'hospitals' | 'timeline' | 'consent' | 'audit'
  >('overview');

  const patientId = selectedPatientId || 'PAT-0001';
  const patient = patientService.getPatientById(patientId);
  const medicalCase = patientService.getMedicalCaseByPatientId(patientId);
  const documents = patientService.getPatientDocuments(patientId);
  const consents = patientService.getPatientConsents(patientId);
  const allTranslations = storage.getTranslations().filter((t) => t.patientId === patientId);
  const auditLogs = auditService.getLogs().filter((l) => l.resourceId === patientId || l.resourceId === medicalCase?.id);
  const allHospitals = storage.getHospitals();

  const [candidateHospitalNoteInput, setCandidateHospitalNoteInput] = useState('');
  const [showAddHospitalModal, setShowAddHospitalModal] = useState(false);

  if (!patient) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">환자 정보를 찾을 수 없습니다.</h2>
        <Button variant="primary" onClick={() => navigate('patient-list')}>
          환자 목록으로 돌아가기
        </Button>
      </div>
    );
  }

  const handleStatusChange = (newStatus: PatientCaseStatus) => {
    patientService.updatePatientStatus(patient.id, newStatus);
    showToast(
      '진행상태 변경',
      `환자 케이스 상태가 [${PATIENT_CASE_STATUS_META[newStatus]?.label || newStatus}]로 업데이트되었습니다.`,
      'success'
    );
  };

  const handleAddCandidateHospital = (hospitalId: string) => {
    patientService.addCandidateHospital(patient.id, hospitalId, '내부 검토 중인 후보 의료기관');
    setShowAddHospitalModal(false);
    showToast('후보 병원 등록', '환자 케이스에 후보 의료기관이 등록되었습니다.', 'success');
  };

  const handleRemoveCandidateHospital = (hospitalId: string) => {
    patientService.removeCandidateHospital(patient.id, hospitalId);
    showToast('후보 병원 삭제', '후보 의료기관이 목록에서 제거되었습니다.', 'info');
  };

  const workflowSteps: { status: PatientCaseStatus; label: string }[] = [
    { status: 'REGISTERED', label: '환자 등록' },
    { status: 'DOCUMENT_REQUIRED', label: '자료 제출' },
    { status: 'TRANSLATING', label: '자동번역' },
    { status: 'REVIEWING', label: '담당자 검수' },
    { status: 'HOSPITAL_REVIEW', label: '병원 검토' },
    { status: 'IN_PROGRESS', label: '진행 중' },
    { status: 'COMPLETED', label: '완료' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Breadcrumb & Actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('patient-list')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>환자 목록으로 돌아가기</span>
        </button>

        <div className="flex items-center gap-2">
          <label htmlFor="case-status" className="text-xs font-semibold text-slate-500">
            진행 상태
          </label>
          <select
            id="case-status"
            value={patient.status}
            onChange={(e) => handleStatusChange(e.target.value as PatientCaseStatus)}
            className="field w-auto py-2 text-xs font-bold"
          >
            {CASE_STATUS_ORDER.map((status) => (
              <option key={status} value={status}>
                {PATIENT_CASE_STATUS_META[status].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Patient Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-black text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded border border-primary-200">
                {patient.patientCode}
              </span>
              <LanguageBadge language={patient.primaryLanguage} />
              <PatientCaseStatusBadge status={patient.status} />
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              {patient.name}
              {patient.localName && (
                <span className="text-lg font-semibold text-slate-400 font-normal">
                  ({patient.localName})
                </span>
              )}
            </h1>

            <div className="text-xs text-slate-500 flex flex-wrap items-center gap-4">
              <span>국적: <strong>{patient.nationality}</strong></span>
              <span>•</span>
              <span>생년월일: <strong>{patient.birthDate} ({patient.gender === 'M' ? '남성' : '여성'})</strong></span>
              <span>•</span>
              <span>담당: <strong>{patient.assignedCoordinatorName}</strong></span>
            </div>
          </div>

          {/* Sensitive Passport Masked Field */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5 text-left md:text-right">
            <span className="text-[11px] font-bold text-slate-400 block uppercase tracking-wider">
              보안 식별자 (여권번호)
            </span>
            <MaskedField
              label="여권번호"
              value={patient.passportNumber}
              resourceId={patient.id}
            />
          </div>
        </div>

        {/* Workflow Timeline Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            <span>케이스 진행 단계 (Case Workflow)</span>
            <span className="text-primary-600 font-semibold">
              현재: {PATIENT_CASE_STATUS_META[patient.status]?.label || patient.status}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {workflowSteps.map((step, idx) => {
              const isCurrent = patient.status === step.status;
              return (
                <div
                  key={step.status}
                  className={`p-2.5 rounded-xl text-center border text-xs font-bold transition-all ${
                    isCurrent
                      ? 'bg-primary-500 text-white border-primary-600 shadow-xs ring-2 ring-primary-300/40'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  <div className="text-[11px] opacity-70">Step {idx + 1}</div>
                  <div className="truncate">{step.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 8-TAB NAVIGATION */}
      <Tabs
        variant="plain"
        value={activeTab}
        onChange={(key) => setActiveTab(key as typeof activeTab)}
        items={[
          { key: 'overview', label: '개요' },
          { key: 'medical', label: '의료정보 & 번역' },
          { key: 'documents', label: '의료자료', count: documents.length },
          { key: 'translations', label: '번역이력', count: allTranslations.length },
          {
            key: 'hospitals',
            label: '후보의료기관',
            count: medicalCase?.candidateHospitalIds.length || 0,
          },
          { key: 'timeline', label: '타임라인' },
          { key: 'consent', label: '법적동의서', count: consents.length },
          { key: 'audit', label: '감사로그', count: auditLogs.length, countTone: 'slate' },
        ]}
      />

      {/* ================= TAB 1: OVERVIEW ================= */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Medical Summary Card */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-500" />
                진료 희망 요약
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-400 block font-semibold">희망 진료과</span>
                  <strong className="text-slate-900 text-sm font-bold">{medicalCase?.specialty}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-400 block font-semibold">진단 상태</span>
                  <strong className="text-slate-900 text-sm font-bold">{medicalCase?.diagnosisStatus} ({medicalCase?.diagnosis})</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-400 block font-semibold">희망 진료 시기</span>
                  <strong className="text-slate-900 font-bold">{medicalCase?.preferredTreatmentPeriod || '2026년 9월'}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-400 block font-semibold">현재 치료 상태</span>
                  <strong className="text-slate-900 font-bold">{medicalCase?.currentTreatment || '약물 복용 중'}</strong>
                </div>
              </div>
            </div>

            {/* Translation Card on Overview */}
            <TranslationCard
              title="환자 호소 증상 원문 및 한국어 번역"
              originalLanguage={patient.primaryLanguage}
              originalText={medicalCase?.symptomsOriginal || ''}
              translatedLanguage="Korean"
              translatedText={medicalCase?.symptomsTranslated || ''}
              status={medicalCase?.symptomsTranslationStatus || 'REVIEW_REQUIRED'}
              recordId="TR-001"
            />
          </div>

          {/* Right Column: Contact & Quick Meta */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 space-y-4 text-xs">
              <h3 className="text-sm font-bold text-slate-900">연락처 및 소통 정보</h3>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <div>
                    <span className="text-slate-400 block text-[11px]">이메일</span>
                    <strong className="text-slate-800">{patient.email}</strong>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <div>
                    <span className="text-slate-400 block text-[11px]">전화번호 / WhatsApp</span>
                    <strong className="text-slate-800 font-mono">{patient.phone}</strong>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <Globe className="w-4 h-4 text-slate-400" />
                  <div>
                    <span className="text-slate-400 block text-[11px]">선호 소통 수단</span>
                    <strong className="text-slate-800">{patient.preferredContactMethod}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 2: MEDICAL INFORMATION & TRANSLATIONS ================= */}
      {activeTab === 'medical' && (
        <div className="space-y-6">
          <TranslationCard
            title="주요 증상 (Symptoms)"
            originalLanguage={patient.primaryLanguage}
            originalText={medicalCase?.symptomsOriginal || ''}
            translatedLanguage="Korean"
            translatedText={medicalCase?.symptomsTranslated || ''}
            status={medicalCase?.symptomsTranslationStatus || 'REVIEW_REQUIRED'}
            recordId="TR-001"
          />

          {medicalCase?.diagnosis && (
            <TranslationCard
              title="진단명 및 소견 (Diagnosis & Clinical Opinion)"
              originalLanguage="English"
              originalText={medicalCase.diagnosis}
              translatedLanguage="Korean"
              translatedText={medicalCase.diagnosisTranslated || medicalCase.diagnosis}
              status="REVIEWED"
              recordId="TR-002"
            />
          )}
        </div>
      )}

      {/* ================= TAB 3: MEDICAL DOCUMENTS ================= */}
      {activeTab === 'documents' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">환자 첨부 의료자료</h3>
              <p className="text-xs text-slate-500">
                진단서, 검사결과지, 처방전 등 암호화 보관된 의료문서 목록입니다.
              </p>
            </div>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-3.5 h-3.5" />}
              onClick={() =>
                showToast(
                  '자료 업로드',
                  '의료자료 업로드 화면은 데모 환경에서 제공되지 않습니다.',
                  'info'
                )
              }
            >
              자료 추가 업로드
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {documents.map((doc) => (
              <div key={doc.id} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center font-bold">
                      PDF
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{doc.fileName}</h4>
                      <span className="text-[11px] text-slate-400">
                        {doc.documentType} · {doc.fileSize} · {doc.uploadedAt}
                      </span>
                    </div>
                  </div>
                  <TranslationStatusBadge status={doc.translationStatus} />
                </div>

                {doc.translatedText && (
                  <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-800 space-y-1">
                    <span className="text-[11px] font-bold text-slate-400">번역 요약:</span>
                    <p className="font-medium leading-relaxed">{doc.translatedText}</p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
                  <span className="text-[11px] text-slate-500 font-mono">
                    접근권한: {doc.accessLevel}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        showToast(
                          '다운로드 시작',
                          '안전 서명된 URL을 통해 파일 원본을 다운로드합니다.',
                          'success'
                        )
                      }
                      leftIcon={<Download className="w-3 h-3" />}
                    >
                      다운로드
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 4: TRANSLATIONS LIST ================= */}
      {activeTab === 'translations' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-900">다국어 번역 기록 및 버전 이력</h3>
            <p className="text-xs text-slate-500">
              Google Cloud Translation Advanced 엔진을 통해 처리된 번역본 및 전문가 검수 이력입니다.
            </p>
          </div>

          <div className="space-y-4">
            {allTranslations.map((tr) => (
              <div key={tr.id} className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-900">{tr.contentType}</span>
                    <span className="text-[11px] font-mono text-slate-500">
                      [{tr.originalLanguage} → {tr.targetLanguage}]
                    </span>
                  </div>
                  <TranslationStatusBadge status={tr.status} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase">원문 (Original)</span>
                    <p className="text-slate-800">{tr.originalText}</p>
                  </div>
                  <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-200 space-y-1">
                    <span className="text-[11px] font-bold text-emerald-700 uppercase">번역본 (Translated)</span>
                    <p className="text-slate-900 font-semibold">{tr.translatedText}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 5: CANDIDATE HOSPITALS WORKSPACE ================= */}
      {activeTab === 'hospitals' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">후보 의료기관 (Candidate Hospitals)</h3>
              <p className="text-xs text-slate-500">
                코디네이터가 수동으로 선별 및 검토 중인 국내외 상급종합병원 목록입니다. (자동 추천 아님)
              </p>
            </div>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-3.5 h-3.5" />}
              onClick={() => setShowAddHospitalModal(true)}
            >
              후보 병원 추가
            </Button>
          </div>

          <div className="space-y-4">
            {medicalCase?.candidateHospitalIds.length === 0 ? (
              <div className="py-12 text-center text-slate-400">
                등록된 후보 의료기관이 없습니다. [후보 병원 추가] 버튼을 눌러 병원을 매핑하세요.
              </div>
            ) : (
              medicalCase?.candidateHospitalIds.map((hId) => {
                const hospital = allHospitals.find((h) => h.id === hId);
                const note = medicalCase.candidateHospitalNotes?.[hId] || '';
                return (
                  <div key={hId} className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          {hospital?.name || hId} ({hospital?.englishName})
                        </h4>
                        <span className="text-[11px] text-slate-500">
                          {hospital?.city}, {hospital?.country} · {hospital?.hospitalType} · 병상수 {hospital?.beds}개
                        </span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRemoveCandidateHospital(hId)}
                        leftIcon={<Trash2 className="w-3.5 h-3.5 text-red-500" />}
                      >
                        제거
                      </Button>
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs">
                      <span className="text-[11px] font-bold text-slate-400 block">내부 검토 메모:</span>
                      <p className="text-slate-800 font-medium">{note || '상세 진료 일정 및 소견서 회신 대기'}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 6: TIMELINE ================= */}
      {activeTab === 'timeline' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
          <h3 className="text-lg font-bold text-slate-900">케이스 워크플로우 타임라인</h3>
          <div className="space-y-4 border-l-2 border-primary-200 ml-4 pl-6">
            <div className="relative space-y-1">
              <div className="w-3 h-3 rounded-full bg-primary-500 absolute -left-[31px] top-1" />
              <div className="text-xs font-bold text-slate-900">2026-08-16 15:20 · 담당자 검수 중</div>
              <p className="text-xs text-slate-500">이지은 코디네이터가 증상 번역본 및 MRI 자료 1차 검토 완료</p>
            </div>
            <div className="relative space-y-1">
              <div className="w-3 h-3 rounded-full bg-primary-300 absolute -left-[31px] top-1" />
              <div className="text-xs font-bold text-slate-900">2026-08-14 10:32 · Google 다국어 자동번역 처리</div>
              <p className="text-xs text-slate-500">Vietnamese → Korean 자동번역 완료 (142자 처리)</p>
            </div>
            <div className="relative space-y-1">
              <div className="w-3 h-3 rounded-full bg-primary-300 absolute -left-[31px] top-1" />
              <div className="text-xs font-bold text-slate-900">2026-08-14 10:30 · 신규 환자 등록 완료</div>
              <p className="text-xs text-slate-500">GMCA Korea 전담팀에서 FP-2026-000128 케이스 발급</p>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 7: CONSENT RECORDS ================= */}
      {activeTab === 'consent' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-900">법적 고지 및 개인정보 동의 이력</h3>
            <p className="text-xs text-slate-500">
              환자가 등록 시 전자서명 및 동의한 7종 세부 법적 항목입니다. (버전 및 IP 기록)
            </p>
          </div>

          <div className="space-y-3">
            {consents.map((c) => (
              <div key={c.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900">{c.consentTitle}</div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    버전: {c.consentVersion} · 동의일시: {c.acceptedAt || '미동의'} · IP: {c.ipAddress || '113.161.72.10'}
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-full font-bold text-xs ${
                  c.accepted ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500'
                }`}>
                  {c.accepted ? '동의 완료' : '미동의'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 8: AUDIT LOGS ================= */}
      {activeTab === 'audit' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-900">환자 데이터 접근 및 열람 감사 로그</h3>
            <p className="text-xs text-slate-500">
              보안 감사 규정에 따라 민감 식별자 조회, 서류 다운로드 등 모든 작업이 기록됩니다. (원문 의료정보 미저장)
            </p>
          </div>

          <div className="space-y-3 text-xs">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between font-mono">
                <div>
                  <div className="font-bold text-slate-900">[{log.action}] {log.details}</div>
                  <div className="text-[11px] text-slate-400">
                    작업자: {log.actorName} ({log.actorRole}) · IP: {log.ipAddress}
                  </div>
                </div>
                <span className="text-[11px] text-slate-500 font-semibold">{log.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal: Add Candidate Hospital */}
      <Modal
        isOpen={showAddHospitalModal}
        onClose={() => setShowAddHospitalModal(false)}
        title="후보 의료기관 선택"
        maxWidth="lg"
        footer={
          <Button variant="outline" size="md" onClick={() => setShowAddHospitalModal(false)}>
            닫기
          </Button>
        }
      >
        <div className="space-y-2">
          {allHospitals.map((h) => (
            <button
              key={h.id}
              onClick={() => handleAddCandidateHospital(h.id)}
              className="w-full p-3.5 rounded-xl border border-slate-200 hover:bg-primary-50 hover:border-primary-300 transition-colors flex items-center justify-between gap-3 text-xs text-left"
            >
              <div className="min-w-0">
                <strong className="text-slate-900 font-bold block truncate">{h.name}</strong>
                <span className="text-slate-500 text-[11px]">
                  {h.city}, {h.country} ({h.hospitalType})
                </span>
              </div>
              <span className="flex-shrink-0 px-3 h-8 inline-flex items-center rounded-xl border border-slate-300 bg-white font-semibold text-slate-700">
                선택
              </span>
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
};
