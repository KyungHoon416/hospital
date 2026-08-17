import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { storage } from '../../services/storage';
import { TranslationStatus, LanguageCode } from '../../types';
import {
  Globe2,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Clock,
  BookOpen,
  ArrowUpDown,
  Download,
  Calendar,
  Languages,
  DollarSign
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { TranslationStatusBadge } from '../../components/common/Badge';

export const TranslationHistoryPage: React.FC = () => {
  const { navigate } = useAuth();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [langFilter, setLangFilter] = useState<string>('all');

  const translations = storage.getTranslations();

  const filtered = translations.filter((tr) => {
    if (query && !tr.originalText.toLowerCase().includes(query.toLowerCase()) && !tr.translatedText.toLowerCase().includes(query.toLowerCase()) && !tr.patientId.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    if (statusFilter !== 'all' && tr.status !== statusFilter) {
      return false;
    }
    if (langFilter !== 'all' && tr.originalLanguage !== langFilter) {
      return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-md border border-primary-200">
              Google Cloud Translation Advanced
            </span>
            <span className="text-xs font-semibold text-slate-500">
              총 {translations.length}건 처리됨
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            다국어 자동번역 및 검수 이력
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="md"
            onClick={() => navigate('medical-glossary')}
            leftIcon={<BookOpen className="w-4 h-4" />}
          >
            의료용어 사전 (Glossary)
          </Button>
          <Button
            variant="outline"
            size="md"
            onClick={() => navigate('translation-usage')}
            leftIcon={<DollarSign className="w-4 h-4" />}
          >
            비용 및 사용량 통계
          </Button>
        </div>
      </div>

      {/* Filter Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative sm:col-span-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="번역 원문, 번역본, 환자 ID 검색..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <select
              value={langFilter}
              onChange={(e) => setLangFilter(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">출발 언어 (전체)</option>
              <option value="Vietnamese">베트남어 (Vietnamese)</option>
              <option value="English">영어 (English)</option>
              <option value="Chinese">중국어 (Chinese)</option>
              <option value="Russian">러시아어 (Russian)</option>
              <option value="Japanese">일본어 (Japanese)</option>
              <option value="Mongolian">몽골어 (Mongolian)</option>
            </select>
          </div>

          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">검수 상태 (전체)</option>
              <option value="REVIEWED">전문가 검수 완료 (REVIEWED)</option>
              <option value="REVIEW_REQUIRED">검수 필요 (REVIEW_REQUIRED)</option>
              <option value="AUTO_TRANSLATED">자동번역 완료 (AUTO_TRANSLATED)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Translations Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">일시 / Record ID</th>
                <th className="py-3.5 px-4">Patient Code</th>
                <th className="py-3.5 px-4">항목 구분</th>
                <th className="py-3.5 px-4">언어 페어</th>
                <th className="py-3.5 px-4">원문 요약 (Original)</th>
                <th className="py-3.5 px-4">번역 결과 (Translated)</th>
                <th className="py-3.5 px-4">검수 상태</th>
                <th className="py-3.5 px-4">검수자 / 버전</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((tr) => (
                <tr key={tr.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-[11px] text-slate-500">
                    <div className="font-bold text-slate-900">{tr.id}</div>
                    <div>{tr.translatedAt}</div>
                  </td>

                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => navigate('patient-detail', tr.patientId)}
                      className="font-mono text-primary-600 font-bold hover:underline"
                    >
                      {tr.patientId}
                    </button>
                  </td>

                  <td className="py-3.5 px-4 font-semibold text-slate-800">
                    {tr.contentType}
                  </td>

                  <td className="py-3.5 px-4 font-mono text-[11px] text-slate-600">
                    {tr.originalLanguage} → {tr.targetLanguage}
                  </td>

                  <td className="py-3.5 px-4 max-w-[200px] truncate text-slate-600" title={tr.originalText}>
                    {tr.originalText}
                  </td>

                  <td className="py-3.5 px-4 max-w-[220px] truncate font-semibold text-slate-900" title={tr.translatedText}>
                    {tr.translatedText}
                  </td>

                  <td className="py-3.5 px-4">
                    <TranslationStatusBadge status={tr.status} />
                  </td>

                  <td className="py-3.5 px-4 text-[11px] text-slate-600">
                    <div>{tr.reviewedBy || '미검수 (자동번역)'}</div>
                    <span className="text-[10px] text-slate-400 font-mono">v{tr.version}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
