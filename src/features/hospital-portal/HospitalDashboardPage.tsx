import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Building,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Eye,
  Bookmark,
  Calendar,
  ArrowRight,
  TrendingUp,
  FileEdit,
  History,
  Lock,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/Badge';

export const HospitalDashboardPage: React.FC = () => {
  const { currentHospital, currentManager, navigate } = useAuth();

  const hospital = currentHospital || {
    id: 'HSP-0001',
    name: '서울대학교병원',
    englishName: 'Seoul National University Hospital',
    country: '대한민국',
    city: '서울',
    verificationStatus: 'verified' as const,
    verificationScore: 98,
    dataCompleteness: 96,
    lastVerifiedAt: '2026-08-01',
    lastUpdatedAt: '2026-08-10',
    beds: 1782,
  };

  const manager = currentManager || {
    name: '김서연',
    department: '의료정보팀',
    position: '팀장',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Dashboard Greeting Header */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-md border border-primary-200">
              Hospital Portal · 기관 전용 관리 센터
            </span>
            <StatusBadge status={hospital.verificationStatus} />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            안녕하세요, {hospital.name} {manager.name} {manager.position}님.
          </h1>

          <p className="text-xs text-slate-500">
            {hospital.englishName} ({hospital.country}, {hospital.city}) • 기관 관리 ID: {hospital.id}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="outline"
            size="md"
            onClick={() => navigate('hospital-change-history')}
            leftIcon={<History className="w-4 h-4" />}
          >
            변경 이력 조회
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('hospital-profile')}
            leftIcon={<FileEdit className="w-4 h-4" />}
          >
            병원 프로필 관리/수정
          </Button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Verification Status */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Verification Status
          </div>
          <div className="text-sm font-bold text-emerald-600 flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            공식 인증 완료
          </div>
          <div className="text-[10px] text-slate-400">정부 DB 검증됨</div>
        </div>

        {/* Profile Completeness */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Completeness
          </div>
          <div className="text-xl font-black text-slate-900">
            {hospital.dataCompleteness}%
          </div>
          <div className="text-[10px] text-emerald-600 font-medium">+12% 전월 대비</div>
        </div>

        {/* Verification Score */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Verification Score
          </div>
          <div className="text-xl font-black text-primary-600">
            {hospital.verificationScore} <span className="text-xs text-slate-400 font-normal">/100</span>
          </div>
          <div className="text-[10px] text-primary-600 font-medium">Top Tier A 등급</div>
        </div>

        {/* Profile Views */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Profile Views
          </div>
          <div className="text-xl font-black text-slate-900">
            1,480
          </div>
          <div className="text-[10px] text-slate-400">기업 고객 조회수</div>
        </div>

        {/* Dataset Saves */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Dataset Saves
          </div>
          <div className="text-xl font-black text-slate-900">
            86건
          </div>
          <div className="text-[10px] text-slate-400">기업 Dataset 저장됨</div>
        </div>

        {/* Last Updated */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Last Updated
          </div>
          <div className="text-sm font-bold text-slate-800">
            {hospital.lastUpdatedAt || '2026.08'}
          </div>
          <div className="text-[10px] text-slate-400">관리자 최종 승인</div>
        </div>
      </div>

      {/* Main Section: Data Completeness & Quick Review Request */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Profile Completeness Meter */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
                Completeness Breakdown
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                병원 정보 완성도 (Overall: {hospital.dataCompleteness}%)
              </h2>
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate('hospital-profile')}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              병원 정보 완성하기
            </Button>
          </div>

          <div className="space-y-4">
            {/* Progress 1: 기본정보 100% */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800">기본정보 (명칭, 주소, 대표연락처, 유형)</span>
                <span className="text-emerald-600">100% (완료)</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full w-full" />
              </div>
            </div>

            {/* Progress 2: 의료정보 90% */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800">의료정보 (진료과목, 병상수, 수술실, 장비)</span>
                <span className="text-primary-600">90%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary-500 rounded-full w-[90%]" />
              </div>
            </div>

            {/* Progress 3: 인증정보 80% */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800">인증정보 (정부인가번호, 라이선스, JCI/ISO 증빙 PDF)</span>
                <span className="text-primary-600">80%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary-500 rounded-full w-[80%]" />
              </div>
            </div>

            {/* Progress 4: 국제진료 70% */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800">국제진료 인프라 (지원 언어, 국제센터, 해외보험 연계)</span>
                <span className="text-amber-600">70%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full w-[70%]" />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600">
              <strong className="text-slate-900 font-bold block">신뢰도 점수 향상 팁</strong>
              국제진료 지원 언어 세부 정보와 최신 의료기관 개설 인가증을 업로드하시면 검증 스코어가 <strong>99점</strong>으로 상승하여 글로벌 제약/연구기관 검색 상단에 추천됩니다.
            </div>
          </div>
        </div>

        {/* Right 1 Col: Change Request Notice & Policy */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              데이터 변경 관리 정책
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              공식 인증된 병원 정보의 신뢰성을 보장하기 위해, 병원 담당자가 수정한 데이터는
              <strong>즉시 라이브 DB에 반영되지 않고 관리자 심사(Change Request)</strong>를 거쳐 안전하게 업데이트됩니다.
            </p>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">진행 중인 변경 요청:</span>
                <span className="font-bold text-primary-600">1건 심사 중</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">최근 승인된 변경:</span>
                <span className="font-bold text-emerald-600">대표전화 번호 수정</span>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => navigate('hospital-change-history')}
            >
              전체 변경 이력 확인
            </Button>
          </div>

          {/* Quick Support / Contact Card */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400" />
              <h4 className="text-xs font-bold text-slate-200">데이터 보안 책임 보장</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              병원 담당자님의 연락처 및 내부 문서는 별도 보안 볼트에 저장되며, 외부 상업적 용도로 제공되지 않습니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
