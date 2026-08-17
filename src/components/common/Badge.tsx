import React from 'react';
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  ShieldCheck,
  Database,
  FileText,
  Globe,
  Building,
  Send
} from 'lucide-react';
import { VerificationStatus, VisibilityLevel, PatientCaseStatus, TranslationStatus, LanguageCode } from '../../types';
export { ScoreGauge } from './ScoreGauge';

/* Shared pill geometry so every status chip lines up in table cells */
const pill = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap border';

/**
 * Single source of truth for case-status wording and colour.
 * Labels are Korean-only — the English suffixes doubled the chip width in
 * tables without adding information. Exported so filters can reuse them
 * instead of showing the raw enum key to users.
 */
export const PATIENT_CASE_STATUS_META: Record<
  PatientCaseStatus | 'default',
  { label: string; className: string; icon?: React.ReactNode }
> = {
  REGISTERED: {
    label: '신규 등록',
    className: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: <Clock className="w-3.5 h-3.5 text-blue-600" />,
  },
  DOCUMENT_REQUIRED: {
    label: '자료 제출 대기',
    className: 'bg-purple-50 text-purple-700 border-purple-200',
    icon: <FileText className="w-3.5 h-3.5 text-purple-600" />,
  },
  TRANSLATING: {
    label: 'AI 자동번역 중',
    className: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    icon: <Globe className="w-3.5 h-3.5 text-indigo-600" />,
  },
  REVIEWING: {
    label: '담당자 검수 중',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: <Clock className="w-3.5 h-3.5 text-amber-600" />,
  },
  HOSPITAL_REVIEW: {
    label: '병원 검토 중',
    className: 'bg-sky-50 text-sky-700 border-sky-200',
    icon: <Building className="w-3.5 h-3.5 text-sky-600" />,
  },
  ADDITIONAL_DOCUMENT_REQUIRED: {
    label: '추가자료 요청',
    className: 'bg-orange-50 text-orange-700 border-orange-200',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-orange-600" />,
  },
  IN_PROGRESS: {
    label: '진료 진행 중',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: <Send className="w-3.5 h-3.5 text-emerald-600" />,
  },
  COMPLETED: {
    label: '케이스 완료',
    className: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />,
  },
  CANCELLED: {
    label: '취소됨',
    className: 'bg-slate-100 text-slate-600 border-slate-200',
    icon: <XCircle className="w-3.5 h-3.5 text-slate-500" />,
  },
  default: {
    label: '상태 미확인',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
  },
};

export const PatientCaseStatusBadge: React.FC<{ status: PatientCaseStatus }> = ({ status }) => {
  const meta = PATIENT_CASE_STATUS_META[status] || PATIENT_CASE_STATUS_META.default;
  return (
    <span className={`${pill} ${meta.className}`}>
      {meta.icon}
      {meta.label || status}
    </span>
  );
};

export const TranslationStatusBadge: React.FC<{ status: TranslationStatus }> = ({ status }) => {
  switch (status) {
    case 'REVIEWED':
      return (
        <span className={`${pill} bg-emerald-50 text-emerald-700 border-emerald-200`}>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          검수완료
        </span>
      );
    case 'REVIEW_REQUIRED':
    case 'AUTO_TRANSLATED':
      return (
        <span className={`${pill} bg-amber-50 text-amber-700 border-amber-200`}>
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
          검수 필요
        </span>
      );
    case 'TRANSLATING':
      return (
        <span className={`${pill} bg-blue-50 text-blue-700 border-blue-200`}>
          <Clock className="w-3.5 h-3.5 text-blue-600 animate-spin" />
          번역 중
        </span>
      );
    case 'TRANSLATION_FAILED':
      return (
        <span className={`${pill} bg-red-50 text-red-700 border-red-200`}>
          <XCircle className="w-3.5 h-3.5 text-red-600" />
          번역 실패
        </span>
      );
    case 'NOT_TRANSLATED':
    default:
      return (
        <span className={`${pill} bg-slate-100 text-slate-600 border-slate-200`}>미번역</span>
      );
  }
};

export const LanguageBadge: React.FC<{ language: LanguageCode }> = ({ language }) => {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap">
      <Globe className="w-3 h-3 text-slate-400" />
      {language}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: VerificationStatus; showIcon?: boolean }> = ({ status, showIcon = true }) => {
  switch (status) {
    case 'verified':
    case 'approved':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          {showIcon && <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />}
          인증 완료
        </span>
      );
    case 'review_requested':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
          {showIcon && <Clock className="w-3.5 h-3.5 text-blue-600" />}
          검토 요청됨
        </span>
      );
    case 'reviewing':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
          {showIcon && <Clock className="w-3.5 h-3.5 text-amber-600" />}
          검토 중
        </span>
      );
    case 'rejected':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
          {showIcon && <XCircle className="w-3.5 h-3.5 text-red-600" />}
          반려
        </span>
      );
    case 'unverified_crawl':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
          {showIcon && <Database className="w-3.5 h-3.5 text-slate-500" />}
          공공 수집 데이터
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
          {showIcon && <FileText className="w-3.5 h-3.5 text-slate-500" />}
          작성 중 (Draft)
        </span>
      );
  }
};

export const VisibilityBadge: React.FC<{ level: VisibilityLevel }> = ({ level }) => {
  switch (level) {
    case 'PUBLIC':
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
          PUBLIC (전체 공개)
        </span>
      );
    case 'BUSINESS_ONLY':
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-blue-50 text-blue-700 border border-blue-200">
          BUSINESS ONLY
        </span>
      );
    case 'PRIVATE':
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-300">
          PRIVATE (보안 격리)
        </span>
      );
  }
};

export const SourceTierBadge: React.FC<{ tier: 'Tier A' | 'Tier B' | 'Tier C' }> = ({ tier }) => {
  switch (tier) {
    case 'Tier A':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-primary-50 text-primary-700 border border-primary-200">
          Tier A (정부/공식)
        </span>
      );
    case 'Tier B':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
          Tier B (국제인증)
        </span>
      );
    case 'Tier C':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
          Tier C (크롤링/웹)
        </span>
      );
  }
};
