import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { storage } from '../../services/storage';
import {
  DollarSign,
  TrendingUp,
  Globe2,
  PieChart,
  Activity,
  Layers,
  ArrowUpRight,
  Settings,
  ShieldCheck
} from 'lucide-react';
import { Button } from '../../components/common/Button';

export const TranslationCostUsagePage: React.FC = () => {
  const { navigate } = useAuth();
  const usage = storage.getTranslationUsage();
  const [costPerMillion, setCostPerMillion] = useState<number>(20.0); // Google standard: $20 / 1M chars

  const calculatedCost = ((usage.totalCharacters / 1000000) * costPerMillion).toFixed(2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-md border border-primary-200">
              API Cost & Volume Analytics
            </span>
            <span className="text-xs font-semibold text-slate-500">
              2026년 8월 기준
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Google Translation 사용량 및 예상 비용
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('translation-history')}
          >
            번역 이력 보기
          </Button>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            이번 달 번역 글자수 (Characters)
          </span>
          <div className="text-3xl font-black text-slate-900">
            {usage.totalCharacters.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> 전월 대비 +14.2%
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            API 호출 요청 건수 (Requests)
          </span>
          <div className="text-3xl font-black text-slate-900">
            {usage.totalRequests.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500">
            실패 건수: <strong className="text-slate-800">{usage.failedRequests}건</strong> (99.9% 성공)
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-primary-200 bg-primary-50/20 shadow-card space-y-2">
          <span className="text-xs font-bold text-primary-700 uppercase tracking-wider">
            예상 API 과금액 (USD)
          </span>
          <div className="text-3xl font-black text-primary-600">
            ${calculatedCost}
          </div>
          <div className="text-[11px] text-primary-700 font-medium">
            (약 {(parseFloat(calculatedCost) * 1350).toLocaleString()}원)
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            번역 엔진 모델
          </span>
          <div className="text-base font-black text-slate-900 pt-1">
            Cloud Translation Advanced
          </div>
          <div className="text-[11px] text-slate-500">
            Medical Glossary 활성화됨
          </div>
        </div>
      </div>

      {/* Language Distribution & Rate Config */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Language Breakdown */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Globe2 className="w-5 h-5 text-primary-500" />
            주요 언어 페어별 번역 비중 (Language Distribution)
          </h3>

          <div className="space-y-4">
            {usage.languageBreakdown.map((item) => (
              <div key={item.language} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-800">{item.language}</span>
                  <span className="text-slate-500 font-mono">
                    {item.percentage}% ({item.characters.toLocaleString()} chars)
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-primary-500 rounded-full transition-all"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Estimator Settings */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Settings className="w-4 h-4 text-slate-500" />
            단가 산정 기준 설정
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                100만 글자당 단가 ($ USD / 1M chars)
              </label>
              <input
                type="number"
                step="1"
                value={costPerMillion}
                onChange={(e) => setCostPerMillion(parseFloat(e.target.value) || 20)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 font-mono font-bold"
              />
              <span className="text-[10px] text-slate-400 block mt-1">
                * Google Cloud Translation Advanced 표준 단가는 $20 / 100만 자입니다.
              </span>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-slate-600 leading-relaxed text-[11px]">
              단가를 실시간으로 변경하여 내부 예산 수립 및 클라우드 비용 시뮬레이션을 수행할 수 있습니다.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
