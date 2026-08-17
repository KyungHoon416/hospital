import React from 'react';
import { useAuth, PageRoute } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { patientService } from '../../services/patientService';
import { hospitalService } from '../../services/hospitalService';
import { translationService } from '../../services/translationService';
import {
  Users,
  CheckCircle2,
  AlertTriangle,
  Send,
  Building,
  Globe2,
  Plus,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Languages,
  BookOpen,
  FileSpreadsheet
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { PatientCaseStatusBadge, LanguageBadge } from '../../components/common/Badge';

export const EnterpriseDashboard: React.FC = () => {
  const { navigate, currentCompany } = useAuth();
  const patients = patientService.getPatients();
  const translationUsage = translationService.getUsageStats();

  /* KPI tiles share one shape so the row reads as a single scannable unit */
  const kpis: {
    label: string;
    figure: string;
    caption: string;
    route: PageRoute;
    icon: React.ReactNode;
    border: string;
    accent: string;
    value: string;
  }[] = [
    {
      label: '전체 등록 환자',
      figure: '1,284',
      caption: '누적 관리 케이스',
      route: 'patient-list',
      icon: <Users className="w-4 h-4" />,
      border: 'border-slate-200 hover:border-primary-300',
      accent: 'text-slate-400',
      value: 'text-slate-900',
    },
    {
      label: '신규 환자',
      figure: '38',
      caption: '이번 주 접수',
      route: 'patient-list',
      icon: <Plus className="w-4 h-4" />,
      border: 'border-blue-200 hover:border-blue-300',
      accent: 'text-blue-500',
      value: 'text-blue-700',
    },
    {
      label: '병원 검토 중',
      figure: '21',
      caption: '상급종합병원 회신 대기',
      route: 'patient-list',
      icon: <Building className="w-4 h-4" />,
      border: 'border-sky-200 hover:border-sky-300',
      accent: 'text-sky-500',
      value: 'text-sky-700',
    },
    {
      label: '추가자료 요청',
      figure: '7',
      caption: '환자 확인 필요',
      route: 'patient-list',
      icon: <AlertTriangle className="w-4 h-4" />,
      border: 'border-amber-300 hover:border-amber-400',
      accent: 'text-amber-500',
      value: 'text-amber-700',
    },
    {
      label: '진료 진행 중',
      figure: '16',
      caption: '국내 체류 중',
      route: 'patient-list',
      icon: <Send className="w-4 h-4" />,
      border: 'border-emerald-200 hover:border-emerald-300',
      accent: 'text-emerald-500',
      value: 'text-emerald-700',
    },
    {
      label: '케이스 완료',
      figure: '942',
      caption: '완료 / 귀국',
      route: 'patient-list',
      icon: <CheckCircle2 className="w-4 h-4" />,
      border: 'border-slate-200 hover:border-slate-300',
      accent: 'text-slate-400',
      value: 'text-slate-900',
    },
    {
      label: '병원 Dataset',
      figure: '3',
      caption: '관심 기관 세트',
      route: 'hospital-search',
      icon: <FileSpreadsheet className="w-4 h-4" />,
      border: 'border-slate-200 hover:border-primary-300',
      accent: 'text-slate-400',
      value: 'text-slate-900',
    },
    {
      label: '번역 사용량',
      figure: '1.48M',
      caption: `누적 $${translationUsage.estimatedCostUsd}`,
      route: 'translation-usage',
      icon: <Languages className="w-4 h-4" />,
      border: 'border-slate-200 hover:border-primary-300',
      accent: 'text-primary-500',
      value: 'text-primary-600',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-md border border-primary-200">
              Foreign Patient CRM · {currentCompany?.name || 'GMCA Korea'}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              유치업자 인가 승인됨
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight text-balance">
            해외환자 전담 케어 &amp; 의료 인텔리전스 콘솔
          </h1>

          <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">
            외국인 환자 케이스 접수, Google 다국어 자동번역 검수, 의료자료 보관 및 글로벌 병원 연동 관리
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
          <Button
            variant="outline"
            size="md"
            onClick={() => navigate('medical-glossary')}
            leftIcon={<BookOpen className="w-4 h-4" />}
          >
            의료용어 사전
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('patient-wizard')}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            신규 환자 등록
          </Button>
        </div>
      </div>

      {/* DASHBOARD KPI METRICS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {kpis.map((kpi) => (
          <button
            key={kpi.label}
            onClick={() => navigate(kpi.route)}
            className={`group text-left bg-white p-4 sm:p-5 rounded-2xl border shadow-xs transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5 ${kpi.border}`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[11px] font-bold text-slate-500 tracking-tight">
                {kpi.label}
              </span>
              <span className={`flex-shrink-0 ${kpi.accent} opacity-70 group-hover:opacity-100 transition-opacity`}>
                {kpi.icon}
              </span>
            </div>

            {/* Uniform value size keeps the row scannable at a glance */}
            <div className={`mt-2 text-[26px] leading-none font-black tabular-nums ${kpi.value}`}>
              {kpi.figure}
            </div>

            <div className="mt-2 text-[11px] font-medium text-slate-400">{kpi.caption}</div>
          </button>
        ))}
      </div>

      {/* Main 2-Column Section — stays single-column until the table has room */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent Active Patient Cases Table */}
        <div className="xl:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-6 sm:px-8">
            <div>
              <span className="text-[11px] font-bold text-primary-600 uppercase tracking-wider">
                Active Patient Queue
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                최근 접수 및 관리 환자 케이스
              </h2>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('patient-list')}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              전체 환자 목록
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] text-slate-500 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4 font-bold">환자 / Patient Code</th>
                  <th className="py-3 px-4 font-bold">국적 / 언어</th>
                  <th className="py-3 px-4 font-bold">진료 희망과목</th>
                  <th className="py-3 px-4 font-bold">진행 상태</th>
                  <th className="py-3 px-4 font-bold">담당 코디네이터</th>
                  <th className="py-3 px-4 font-bold text-right">
                    <span className="sr-only">상세 보기</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {patients.slice(0, 5).map((p) => {
                  const medicalCase = patientService.getMedicalCaseByPatientId(p.id);
                  return (
                    <tr
                      key={p.id}
                      onClick={() => navigate('patient-detail', p.id)}
                      className="group hover:bg-primary-50/40 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors whitespace-nowrap">
                          {p.name}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono mt-0.5 whitespace-nowrap">
                          {p.patientCode}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-800 whitespace-nowrap">
                          {p.nationality}
                        </div>
                        <div className="mt-1">
                          <LanguageBadge language={p.primaryLanguage} />
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-slate-900">
                          {medicalCase?.specialty || '정형외과'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <PatientCaseStatusBadge status={p.status} />
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 font-medium whitespace-nowrap">
                        {p.assignedCoordinatorName}
                      </td>
                      {/* The whole row navigates; the chevron is the visual affordance */}
                      <td className="py-3.5 px-4 text-right">
                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary-500 transition-colors inline-block" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Translation Status & Quick Actions */}
        <div className="space-y-6">
          {/* Translation Queue Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 min-w-0">
                <Globe2 className="w-4 h-4 text-primary-500 flex-shrink-0" />
                <span className="truncate">Google Translation 현황</span>
              </h3>
              <span className="flex-shrink-0 text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 whitespace-nowrap">
                검수 대기 2건
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex items-start justify-between gap-2 font-bold text-slate-800">
                  <span className="font-mono text-[11px]">FP-2026-000128 (베트남어)</span>
                  <span className="flex-shrink-0 text-amber-600 text-[11px] whitespace-nowrap">
                    증상 번역본 검수
                  </span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed line-clamp-2">
                  &ldquo;운동 후 우측 무릎 통증 지속... 전방십자인대 및 반월상 연골 파열 의증&rdquo;
                </p>
                <button
                  onClick={() => navigate('patient-detail', 'PAT-0001')}
                  className="text-primary-600 font-bold hover:underline text-[11px] inline-flex items-center gap-1 pt-0.5"
                >
                  번역 검수하기
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex items-start justify-between gap-2 font-bold text-slate-800">
                  <span className="font-mono text-[11px]">FP-2026-000133 (몽골어)</span>
                  <span className="flex-shrink-0 text-blue-600 text-[11px] whitespace-nowrap">
                    자동번역 진행 중
                  </span>
                </div>
                <p className="text-slate-500 text-[11px] leading-relaxed">
                  몽골 현지 병원 혈액검사 소견서 번역 파이프라인 처리 중...
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => navigate('translation-history')}
            >
              전체 번역 이력 관리
            </Button>
          </div>

          {/* Hospital Search Quick Shortcut */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 space-y-3.5 shadow-lg">
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4 text-primary-400" />
              <h4 className="text-sm font-bold text-white">후보 의료기관 검색 연동</h4>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              환자의 진료과목과 지원 언어에 적합한 35개국 검증 상급의료기관을 검색하여 케이스에 즉시 매핑할 수 있습니다.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="w-full bg-white text-slate-900 hover:bg-slate-100"
              onClick={() => navigate('hospital-search')}
            >
              글로벌 병원 데이터베이스 검색
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
