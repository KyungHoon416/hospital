import React from 'react';
import { ShieldCheck, Award } from 'lucide-react';

interface ScoreGaugeProps {
  score: number; // 0 - 100
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({
  score,
  size = 'md',
  showLabel = true,
}) => {
  const getScoreColor = (val: number) => {
    if (val >= 90) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (val >= 75) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (val >= 50) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getScoreBadge = (val: number) => {
    if (val >= 90) return { label: 'Top Tier Verified', color: 'bg-emerald-500' };
    if (val >= 75) return { label: 'Verified', color: 'bg-blue-500' };
    if (val >= 50) return { label: 'Partial Verified', color: 'bg-amber-500' };
    return { label: 'Unverified', color: 'bg-slate-400' };
  };

  const badge = getScoreBadge(score);

  if (size === 'sm') {
    return (
      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg border text-xs font-bold bg-white border-slate-200 shadow-2xs">
        <ShieldCheck className="w-3.5 h-3.5 text-primary-500" />
        <span>{score}</span>
        <span className="text-[11px] text-slate-400 font-normal">/100</span>
      </div>
    );
  }

  if (size === 'lg') {
    return (
      <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200">
        <div className={`relative flex flex-col items-center justify-center w-20 h-20 rounded-2xl border-2 font-bold shadow-xs ${getScoreColor(score)}`}>
          <span className="text-2xl font-extrabold tracking-tight">{score}</span>
          <span className="text-[11px] uppercase font-semibold text-slate-500">Score</span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${badge.color}`} />
            <h4 className="text-sm font-bold text-slate-900">{badge.label}</h4>
          </div>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            정부 DB, 공식 홈페이지, 인허가 서류 및 다중 교차 검증 알고리즘에 의해 산출된 데이터 신뢰도 점수입니다.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <div className={`flex items-center gap-1 px-2.5 py-1 rounded-xl border text-xs font-bold ${getScoreColor(score)}`}>
        <ShieldCheck className="w-4 h-4" />
        <span>{score}</span>
        <span className="text-[11px] opacity-70">/100</span>
      </div>
      {showLabel && (
        <span className="text-xs font-medium text-slate-500">
          신뢰도 점수
        </span>
      )}
    </div>
  );
};
