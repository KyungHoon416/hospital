import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { patientService } from '../../services/patientService';
import { hospitalService } from '../../services/hospitalService';
import { translationService } from '../../services/translationService';
import {
  Users,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Send,
  Building,
  Globe2,
  FileText,
  Plus,
  ArrowRight,
  Search,
  ExternalLink,
  ShieldCheck,
  Languages,
  BookOpen,
  ChevronRight,
  TrendingUp,
  FileSpreadsheet
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { PatientCaseStatusBadge, TranslationStatusBadge, LanguageBadge } from '../../components/common/Badge';

export const EnterpriseDashboard: React.FC = () => {
  const { navigate, currentCompany } = useAuth();
  const patients = patientService.getPatients();
  const translationUsage = translationService.getUsageStats();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-md border border-primary-200">
              Foreign Patient CRM · {currentCompany?.name || 'GMCA Korea'}
            </span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
              유치업자 인가 승인됨
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            해외환자 전담 케어 & 의료 인텔리전스 콘솔
          </h1>

          <p className="text-xs text-slate-500">
            외국인 환자 케이스 접수, Google 다국어 자동번역 검수, 의료자료 보관 및 글로벌 병원 연동 관리
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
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

      {/* 8 DASHBOARD KPI METRICS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {/* Total Patients */}
        <div
          onClick={() => navigate('patient-list')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1 hover:border-primary-300 transition-all cursor-pointer"
        >
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            전체 등록 환자
          </div>
          <div className="text-2xl font-black text-slate-900">
            1,284
          </div>
          <div className="text-[10px] text-primary-600 font-semibold flex items-center gap-0.5">
            <Users className="w-3 h-3" /> 누적 관리
          </div>
        </div>

        {/* New */}
        <div
          onClick={() => navigate('patient-list')}
          className="bg-white p-4 rounded-2xl border border-blue-200 bg-blue-50/20 shadow-xs space-y-1 hover:border-blue-300 transition-all cursor-pointer"
        >
          <div className="text-[10px] font-bold text-blue-700 uppercase tracking-wider">
            신규 환자
          </div>
          <div className="text-2xl font-black text-blue-700">
            38
          </div>
          <div className="text-[10px] text-blue-600 font-medium">이번 주 접수</div>
        </div>

        {/* Hospital Review */}
        <div
          onClick={() => navigate('patient-list')}
          className="bg-white p-4 rounded-2xl border border-sky-200 bg-sky-50/20 shadow-xs space-y-1 hover:border-sky-300 transition-all cursor-pointer"
        >
          <div className="text-[10px] font-bold text-sky-700 uppercase tracking-wider">
            병원 검토 중
          </div>
          <div className="text-2xl font-black text-sky-700">
            21
          </div>
          <div className="text-[10px] text-sky-600 font-medium">상급종합병원</div>
        </div>

        {/* Action Required */}
        <div
          onClick={() => navigate('patient-list')}
          className="bg-white p-4 rounded-2xl border border-amber-200 bg-amber-50/30 shadow-xs space-y-1 hover:border-amber-300 transition-all cursor-pointer"
        >
          <div className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">
            추가자료 요청
          </div>
          <div className="text-2xl font-black text-amber-700">
            7
          </div>
          <div className="text-[10px] text-amber-600 font-medium">환자 확인 필요</div>
        </div>

        {/* In Progress */}
        <div
          onClick={() => navigate('patient-list')}
          className="bg-white p-4 rounded-2xl border border-emerald-200 bg-emerald-50/20 shadow-xs space-y-1 hover:border-emerald-300 transition-all cursor-pointer"
        >
          <div className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
            진료 진행 중
          </div>
          <div className="text-2xl font-black text-emerald-700">
            16
          </div>
          <div className="text-[10px] text-emerald-600 font-medium">국내 체류 중</div>
        </div>

        {/* Completed */}
        <div
          onClick={() => navigate('patient-list')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1 hover:border-slate-300 transition-all cursor-pointer"
        >
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            케이스 완료
          </div>
          <div className="text-2xl font-black text-slate-900">
            942
          </div>
          <div className="text-[10px] text-slate-400">완료/귀국</div>
        </div>

        {/* Datasets */}
        <div
          onClick={() => navigate('hospital-search')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1 hover:border-primary-300 transition-all cursor-pointer"
        >
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            병원 Dataset
          </div>
          <div className="text-2xl font-black text-slate-900">
            3
          </div>
          <div className="text-[10px] text-primary-600 font-medium">관심 기관 세트</div>
        </div>

        {/* Translation Usage */}
        <div
          onClick={() => navigate('translation-usage')}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-1 hover:border-primary-300 transition-all cursor-pointer"
        >
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            번역 사용량
          </div>
          <div className="text-lg font-black text-primary-600 leading-tight pt-1">
            1.48M
          </div>
          <div className="text-[10px] text-slate-500 font-mono">${translationUsage.estimatedCostUsd}</div>
        </div>
      </div>

      {/* Main 2-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Recent Active Patient Cases Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
                Active Patient Queue
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5">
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
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                  <th className="py-3 px-3">Patient Code / 성명</th>
                  <th className="py-3 px-3">국적 / 언어</th>
                  <th className="py-3 px-3">진료 희망과목</th>
                  <th className="py-3 px-3">진행 상태</th>
                  <th className="py-3 px-3">담당 코디네이터</th>
                  <th className="py-3 px-3 text-right">상세</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {patients.slice(0, 5).map((p) => {
                  const medicalCase = patientService.getMedicalCaseByPatientId(p.id);
                  return (
                    <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-3">
                        <div
                          onClick={() => navigate('patient-detail', p.id)}
                          className="font-bold text-slate-900 hover:text-primary-600 cursor-pointer"
                        >
                          {p.name}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          {p.patientCode} {p.localName && `(${p.localName})`}
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="font-semibold text-slate-800">{p.nationality}</div>
                        <LanguageBadge language={p.primaryLanguage} />
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="font-semibold text-slate-900">
                          {medicalCase?.specialty || '정형외과'}
                        </span>
                      </td>
                      <td className="py-3.5 px-3">
                        <PatientCaseStatusBadge status={p.status} />
                      </td>
                      <td className="py-3.5 px-3 text-slate-600 font-medium">
                        {p.assignedCoordinatorName.split(' ')[0]} {p.assignedCoordinatorName.split(' ')[1]}
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate('patient-detail', p.id)}
                        >
                          조회
                        </Button>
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
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-primary-500" />
                Google Translation 현황
              </h3>
              <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                검수 대기 2건
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex items-center justify-between font-bold text-slate-800">
                  <span>FP-2026-000128 (베트남어)</span>
                  <span className="text-amber-600 text-[10px]">증상 번역본 검수</span>
                </div>
                <p className="text-slate-600 text-[11px] line-clamp-2">
                  "운동 후 우측 무릎 통증 지속... 전방십자인대 및 반월상 연골 파열 의증"
                </p>
                <button
                  onClick={() => navigate('patient-detail', 'PAT-0001')}
                  className="text-primary-600 font-bold hover:underline text-[11px] block pt-1"
                >
                  번역 검수하기 →
                </button>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex items-center justify-between font-bold text-slate-800">
                  <span>FP-2026-000133 (몽골어)</span>
                  <span className="text-blue-600 text-[10px]">자동번역 진행 중</span>
                </div>
                <p className="text-slate-500 text-[11px]">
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
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 space-y-3 shadow-lg">
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4 text-primary-400" />
              <h4 className="text-xs font-bold text-slate-200">후보 의료기관 검색 연동</h4>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              환자의 진료과목과 지원 언어에 적합한 35개국 검증 상급의료기관을 검색하여 케이스에 즉시 매핑할 수 있습니다.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="w-full bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs"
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
