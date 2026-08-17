import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { translationService } from '../../services/translationService';
import { storage } from '../../services/storage';
import { MedicalGlossaryTerm, LanguageCode } from '../../types';
import {
  BookOpen,
  Plus,
  Search,
  CheckCircle2,
  Filter,
  Sparkles,
  ArrowRight,
  Languages,
  ShieldCheck
} from 'lucide-react';
import { Button } from '../../components/common/Button';

export const MedicalGlossaryPage: React.FC = () => {
  const { navigate } = useAuth();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newTerm, setNewTerm] = useState({
    sourceTerm: '',
    targetTerm: '',
    sourceLanguage: 'English' as LanguageCode,
    targetLanguage: 'Korean' as LanguageCode,
    category: '진료과' as any,
  });

  const glossary = storage.getGlossary();

  const filtered = glossary.filter((g) => {
    if (query && !g.sourceTerm.toLowerCase().includes(query.toLowerCase()) && !g.targetTerm.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    if (categoryFilter !== 'all' && g.category !== categoryFilter) {
      return false;
    }
    return true;
  });

  const handleAddTerm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTerm.sourceTerm.trim() || !newTerm.targetTerm.trim()) {
      showToast('입력 오류', '원문 용어와 번역 표준 용어를 입력해 주세요.', 'error');
      return;
    }

    translationService.addGlossaryTerm({
      sourceTerm: newTerm.sourceTerm,
      targetTerm: newTerm.targetTerm,
      sourceLanguage: newTerm.sourceLanguage,
      targetLanguage: newTerm.targetLanguage,
      category: newTerm.category,
      status: 'ACTIVE',
    });

    setShowAddModal(false);
    setNewTerm({
      sourceTerm: '',
      targetTerm: '',
      sourceLanguage: 'English',
      targetLanguage: 'Korean',
      category: '진료과',
    });
    showToast('용어 등록 완료', 'Google Cloud Translation Glossary에 표준 의료용어가 동기화되었습니다.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-md border border-primary-200">
              Google Translation Glossary Engine
            </span>
            <span className="text-xs font-semibold text-slate-500">
              총 {glossary.length}개 의료 표준용어 등록됨
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            의료 표준용어 사전 (Medical Glossary)
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="primary"
            size="md"
            onClick={() => setShowAddModal(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            표준 용어 추가
          </Button>
        </div>
      </div>

      {/* Description Info Banner */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-primary-500 flex-shrink-0" />
          <p className="text-xs text-slate-600">
            등록된 표준 의학용어는 <strong>Google Cloud Translation API 사전(Glossary)</strong>과 실시간 동기화되어 다국어 번역 시 우선 치환 적용됩니다.
          </p>
        </div>
      </div>

      {/* Filter Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="영문 원문 용어 (Source) 또는 국문 표준 용어 검색..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">용어 카테고리 (전체)</option>
              <option value="진료과">진료과 (Specialty)</option>
              <option value="증상">증상 (Symptoms)</option>
              <option value="검사/진단">검사/진단 (Diagnostics/Lab)</option>
              <option value="약물/처방">약물/처방 (Medication)</option>
              <option value="치료/수술">치료/수술 (Surgery/Treatment)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Glossary Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">Term ID</th>
                <th className="py-3.5 px-4">출발 언어 용어 (Source Term)</th>
                <th className="py-3.5 px-4">표준 번역 용어 (Target Term)</th>
                <th className="py-3.5 px-4">언어 페어</th>
                <th className="py-3.5 px-4">카테고리</th>
                <th className="py-3.5 px-4">상태</th>
                <th className="py-3.5 px-4">동기화 일자</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((term) => (
                <tr key={term.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-500 text-[11px]">
                    {term.id}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    {term.sourceTerm}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-primary-700 bg-primary-50/30">
                    {term.targetTerm}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-slate-600">
                    {term.sourceLanguage} → {term.targetLanguage}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700">
                      {term.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      ACTIVE
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-400 text-[11px]">
                    {term.updatedAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Term Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full space-y-4">
            <h3 className="text-lg font-bold text-slate-900">표준 의학용어 사전 추가</h3>

            <form onSubmit={handleAddTerm} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">원문 용어 (Source Term) *</label>
                <input
                  type="text"
                  required
                  placeholder="예: Chemotherapy"
                  value={newTerm.sourceTerm}
                  onChange={(e) => setNewTerm({ ...newTerm, sourceTerm: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">표준 번역 용어 (Target Term) *</label>
                <input
                  type="text"
                  required
                  placeholder="예: 항암화학요법"
                  value={newTerm.targetTerm}
                  onChange={(e) => setNewTerm({ ...newTerm, targetTerm: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 font-bold text-primary-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">출발 언어</label>
                  <select
                    value={newTerm.sourceLanguage}
                    onChange={(e) => setNewTerm({ ...newTerm, sourceLanguage: e.target.value as any })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  >
                    <option value="English">영어 (English)</option>
                    <option value="Vietnamese">베트남어 (Vietnamese)</option>
                    <option value="Chinese">중국어 (Chinese)</option>
                    <option value="Russian">러시아어 (Russian)</option>
                    <option value="Japanese">일본어 (Japanese)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">도착 언어</label>
                  <select
                    value={newTerm.targetLanguage}
                    onChange={(e) => setNewTerm({ ...newTerm, targetLanguage: e.target.value as any })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  >
                    <option value="Korean">한국어 (Korean)</option>
                    <option value="English">영어 (English)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">카테고리</label>
                <select
                  value={newTerm.category}
                  onChange={(e) => setNewTerm({ ...newTerm, category: e.target.value as any })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                >
                  <option value="진료과">진료과</option>
                  <option value="증상">증상</option>
                  <option value="검사/진단">검사/진단</option>
                  <option value="약물/처방">약물/처방</option>
                  <option value="치료/수술">치료/수술</option>
                  <option value="기타">기타</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <Button variant="outline" size="sm" type="button" onClick={() => setShowAddModal(false)}>
                  취소
                </Button>
                <Button variant="primary" size="sm" type="submit">
                  사전에 등록
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
