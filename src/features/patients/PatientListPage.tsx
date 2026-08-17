import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { patientService, PatientFilterParams } from '../../services/patientService';
import {
  Users,
  Search,
  Filter,
  Plus,
  ArrowUpDown,
  Download,
  Calendar,
  Globe,
  UserCheck,
  ChevronRight,
  RefreshCw
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import {
  PatientCaseStatusBadge,
  LanguageBadge,
  PATIENT_CASE_STATUS_META,
} from '../../components/common/Badge';
import { EmptyState } from '../../components/common/EmptyState';
import { PatientCaseStatus } from '../../types';
import { useToast } from '../../context/ToastContext';

const STATUS_FILTERS = [
  'all',
  'REGISTERED',
  'REVIEWING',
  'HOSPITAL_REVIEW',
  'IN_PROGRESS',
  'COMPLETED',
];

export const PatientListPage: React.FC = () => {
  const { navigate } = useAuth();
  const { showToast } = useToast();
  const [filters, setFilters] = useState<PatientFilterParams>({
    query: '',
    country: 'all',
    language: 'all',
    specialty: 'all',
    coordinator: 'all',
    status: 'all',
  });

  const [sortField, setSortField] = useState<'updatedAt' | 'name' | 'patientCode'>('updatedAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const patients = patientService.getPatients(filters);

  const handleResetFilters = () => {
    setFilters({
      query: '',
      country: 'all',
      language: 'all',
      specialty: 'all',
      coordinator: 'all',
      status: 'all',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-md border border-primary-200">
              Foreign Patient CRM
            </span>
            <span className="text-xs font-semibold text-slate-500">
              총 {patients.length}명 관리 중
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            외국인 환자 케이스 목록
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="md"
            onClick={() =>
              showToast(
                '다운로드 시작',
                '외국인환자 목록이 암호화된 CSV 파일로 다운로드되었습니다.',
                'success'
              )
            }
            leftIcon={<Download className="w-4 h-4" />}
          >
            엑셀 다운로드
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

      {/* Filter Control Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search Box */}
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <label htmlFor="patient-search" className="sr-only">
              환자 검색
            </label>
            <input
              id="patient-search"
              type="search"
              value={filters.query}
              onChange={(e) => setFilters({ ...filters, query: e.target.value })}
              placeholder="환자명 (영문/현지어), Patient ID, 이메일 검색..."
              className="field pl-10"
            />
          </div>

          {/* Country Filter */}
          <div>
            <select
              value={filters.country}
              onChange={(e) => setFilters({ ...filters, country: e.target.value })}
              className="field font-medium"
            >
              <option value="all">국적 (전체)</option>
              <option value="베트남">베트남 (Vietnam)</option>
              <option value="미국">미국 (USA)</option>
              <option value="중국">중국 (China)</option>
              <option value="러시아">러시아 (Russia)</option>
              <option value="일본">일본 (Japan)</option>
              <option value="몽골">몽골 (Mongolia)</option>
              <option value="카자흐스탄">카자흐스탄 (Kazakhstan)</option>
            </select>
          </div>

          {/* Primary Language Filter */}
          <div>
            <select
              value={filters.language}
              onChange={(e) => setFilters({ ...filters, language: e.target.value })}
              className="field font-medium"
            >
              <option value="all">주요 사용 언어 (전체)</option>
              <option value="Vietnamese">베트남어 (Vietnamese)</option>
              <option value="English">영어 (English)</option>
              <option value="Chinese">중국어 (Chinese)</option>
              <option value="Russian">러시아어 (Russian)</option>
              <option value="Japanese">일본어 (Japanese)</option>
              <option value="Mongolian">몽골어 (Mongolian)</option>
              <option value="Arabic">아랍어 (Arabic)</option>
            </select>
          </div>
        </div>

        {/* Secondary Filter Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold text-slate-400 text-[11px] uppercase tracking-wider mr-0.5">
              상태 필터
            </span>

            {/* Status Pills — labelled in Korean rather than by raw enum key */}
            {STATUS_FILTERS.map((st) => {
              const isActive = filters.status === st;
              return (
                <button
                  key={st}
                  onClick={() => setFilters({ ...filters, status: st })}
                  aria-pressed={isActive}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    isActive
                      ? 'bg-primary-500 border-primary-500 text-white shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  {st === 'all'
                    ? '전체 상태'
                    : PATIENT_CASE_STATUS_META[st as PatientCaseStatus]?.label || st}
                </button>
              );
            })}
          </div>

          <button
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 hover:text-slate-700 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>필터 초기화</span>
          </button>
        </div>
      </div>

      {/* Empty state — shared by both the mobile card list and the desktop table */}
      {patients.length === 0 && (
        <EmptyState
          icon={<Users className="w-6 h-6" />}
          title="검색 조건에 일치하는 등록 환자가 없습니다"
          description="검색어나 필터를 조정해 다시 시도해 보세요."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={handleResetFilters}
              leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
            >
              필터 초기화
            </Button>
          }
        />
      )}

      {/* Mobile: card list. A 8-column table is unusable at phone widths. */}
      {patients.length > 0 && (
        <div className="lg:hidden space-y-3">
          {patients.map((p) => {
            const medicalCase = patientService.getMedicalCaseByPatientId(p.id);
            return (
              <button
                key={p.id}
                onClick={() => navigate('patient-detail', p.id)}
                className="w-full text-left bg-white rounded-2xl border border-slate-200 shadow-card p-4 space-y-3 active:bg-slate-50 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 truncate">{p.name}</div>
                    <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                      {p.patientCode}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 flex-shrink-0 mt-0.5" />
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <PatientCaseStatusBadge status={p.status} />
                  <LanguageBadge language={p.primaryLanguage} />
                </div>

                <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-[11px] pt-1 border-t border-slate-100">
                  <div className="min-w-0">
                    <dt className="text-slate-400 font-semibold">국적</dt>
                    <dd className="text-slate-800 font-medium truncate">{p.nationality}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-slate-400 font-semibold">희망 진료과목</dt>
                    <dd className="text-slate-800 font-medium truncate">
                      {medicalCase?.specialty || '일반내과'}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-slate-400 font-semibold">담당 코디네이터</dt>
                    <dd className="text-slate-800 font-medium truncate">
                      {p.assignedCoordinatorName}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-slate-400 font-semibold">최근 수정</dt>
                    <dd className="text-slate-800 font-medium font-mono truncate">{p.updatedAt}</dd>
                  </div>
                </dl>
              </button>
            );
          })}
        </div>
      )}

      {/* Desktop: full data table */}
      <div
        className={`hidden bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden ${
          patients.length > 0 ? 'lg:block' : ''
        }`}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] text-slate-500 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4 font-bold">환자 / Patient Code</th>
                <th className="py-3.5 px-4 font-bold">국적 및 거주국</th>
                <th className="py-3.5 px-4 font-bold">언어 / 소통방식</th>
                <th className="py-3.5 px-4 font-bold">희망 진료과목</th>
                <th className="py-3.5 px-4 font-bold">담당 코디네이터</th>
                <th className="py-3.5 px-4 font-bold">진행 상태</th>
                <th className="py-3.5 px-4 font-bold">등록 / 수정일</th>
                <th className="py-3.5 px-4 font-bold text-right">상세</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {patients.map((p) => {
                const medicalCase = patientService.getMedicalCaseByPatientId(p.id);
                return (
                    <tr
                      key={p.id}
                      onClick={() => navigate('patient-detail', p.id)}
                      className="hover:bg-primary-50/30 transition-colors cursor-pointer group"
                    >
                      <td className="py-4 px-4">
                        <div className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                          {p.name}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono">
                          {p.patientCode} {p.localName && `(${p.localName})`}
                        </div>
                      </td>

                      <td className="py-4 px-4 font-medium text-slate-800">
                        <div>{p.nationality}</div>
                        <div className="text-[11px] text-slate-400">거주: {p.countryOfResidence}</div>
                      </td>

                      <td className="py-4 px-4">
                        <div className="flex items-center gap-1 mb-1">
                          <LanguageBadge language={p.primaryLanguage} />
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono">
                          {p.preferredContactMethod} {p.interpreterRequired && '· 통역 필요'}
                        </div>
                      </td>

                      <td className="py-4 px-4">
                        <span className="font-bold text-slate-900">
                          {medicalCase?.specialty || '일반내과'}
                        </span>
                        {medicalCase?.diagnosisStatus && (
                          <span className="block text-[11px] text-slate-400">
                            {medicalCase.diagnosisStatus}
                          </span>
                        )}
                      </td>

                      <td className="py-4 px-4 text-slate-700 font-medium">
                        {p.assignedCoordinatorName}
                      </td>

                      <td className="py-4 px-4">
                        <PatientCaseStatusBadge status={p.status} />
                      </td>

                      <td className="py-4 px-4 text-slate-500 font-mono text-[11px]">
                        <div>{p.updatedAt}</div>
                        <div className="text-[11px] text-slate-400">최초: {p.createdAt.split(' ')[0]}</div>
                      </td>

                      <td className="py-4 px-4 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate('patient-detail', p.id);
                          }}
                          rightIcon={<ChevronRight className="w-3.5 h-3.5" />}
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
    </div>
  );
};
