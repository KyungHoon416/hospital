import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { storage } from '../../services/storage';
import { hospitalService } from '../../services/hospitalService';
import {
  Search,
  Download,
  FolderArchive,
  Code,
  KeyRound,
  CheckCircle2,
  TrendingUp,
  FileSpreadsheet,
  ExternalLink,
  Plus
} from 'lucide-react';
import { Button } from '../../components/common/Button';

export const BusinessDashboardPage: React.FC = () => {
  const { navigate, currentCompany } = useAuth();
  const datasets = storage.getDatasets();

  const subscription = currentCompany?.subscription || {
    tier: 'Business',
    status: 'active',
    searchesUsedThisMonth: 128,
    monthlySearchLimit: 500,
    apiCallsUsedThisMonth: 1420,
    monthlyApiLimit: 10000,
    datasetsLimit: 10,
    renewsAt: '2026-09-01',
  };

  const handleQuickDownload = (datasetTitle: string, count: number) => {
    const hospitals = hospitalService.getHospitals().slice(0, count);
    const csv = hospitalService.exportHospitalsToCSV(hospitals);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${datasetTitle.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-md border border-primary-200">
              {subscription.tier || 'Business'} 플랜 활성
            </span>
            <span className="text-xs font-semibold text-slate-500">
              {currentCompany?.name || '기업 회원'} (사업자번호: {currentCompany?.registrationNumber || '214-88-00912'})
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            데이터 구독 & API 관리 대시보드
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="md"
            onClick={() => navigate('hospital-search')}
            leftIcon={<Search className="w-4 h-4" />}
          >
            병원 검색
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('datasets')}
            leftIcon={<Download className="w-4 h-4" />}
          >
            Dataset 관리
          </Button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Monthly Searches */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">이번 달 검색 쿼리</span>
            <div className="w-8 h-8 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
              <Search className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {subscription.searchesUsedThisMonth}
            <span className="text-xs text-slate-400 font-mono font-normal"> / {subscription.monthlySearchLimit}회</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-primary-600 h-1.5 rounded-full"
              style={{
                width: `${Math.min(100, ((subscription.searchesUsedThisMonth || 0) / (subscription.monthlySearchLimit || 1)) * 100)}%`,
              }}
            />
          </div>
        </div>

        {/* Saved Datasets */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">보유 Dataset</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <FolderArchive className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {datasets.length}
            <span className="text-xs text-slate-400 font-mono font-normal"> / {subscription.datasetsLimit}개</span>
          </div>
          <div className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> 정상 연동 중
          </div>
        </div>

        {/* Monthly API Calls */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">API 호출 사용량</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <Code className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {(subscription.apiCallsUsedThisMonth || 0).toLocaleString()}
            <span className="text-xs text-slate-400 font-mono font-normal"> / {(subscription.monthlyApiLimit || 0).toLocaleString()} calls</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-purple-600 h-1.5 rounded-full"
              style={{
                width: `${Math.min(100, ((subscription.apiCallsUsedThisMonth || 0) / (subscription.monthlyApiLimit || 1)) * 100)}%`,
              }}
            />
          </div>
        </div>

        {/* Subscription Plan */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">구독 플랜</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <KeyRound className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {subscription.tier || 'Business'}
          </div>
          <span className="text-xs text-slate-400 block">
            갱신일: {subscription.renewsAt || '2026-09-01'}
          </span>
        </div>
      </div>

      {/* Main Datasets & API Docs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-slate-900">내 커스텀 Dataset 목록</h3>
            <Button variant="primary" size="sm" onClick={() => navigate('datasets')}>
              새 Dataset 만들기
            </Button>
          </div>

          <div className="space-y-4">
            {datasets.map((ds) => (
              <div key={ds.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{ds.title}</h4>
                  <p className="text-xs text-slate-500">{ds.description} ({ds.hospitalIds.length}개 병원)</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickDownload(ds.title, ds.hospitalIds.length)}
                  leftIcon={<Download className="w-3.5 h-3.5" />}
                >
                  CSV 다운로드
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 space-y-4 shadow-lg">
          <div className="flex items-center gap-2 text-primary-400">
            <Code className="w-5 h-5" />
            <h3 className="font-bold text-sm">Enterprise REST API 연동</h3>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            REST API 엔드포인트를 통해 귀사의 내부 CRM 또는 ERP에 12만+ 검증 병원 데이터를 실시간 동기화할 수 있습니다.
          </p>
          <Button
            variant="secondary"
            size="sm"
            className="w-full bg-white text-slate-900 hover:bg-slate-100 font-bold"
            onClick={() => navigate('api-docs')}
          >
            API 콘솔 & 스펙 보기
          </Button>
        </div>
      </div>
    </div>
  );
};
