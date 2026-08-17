import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { auditService } from '../../services/auditService';
import {
  ShieldCheck,
  Lock,
  Database,
  Users,
  FileText,
  Key,
  Layers,
  Search,
  Filter,
  CheckCircle2,
  Server,
  Eye
} from 'lucide-react';
import { Button } from '../../components/common/Button';

export const SecurityPage: React.FC = () => {
  const { navigate } = useAuth();
  const [query, setQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('all');

  const logs = auditService.getLogs();

  const filteredLogs = logs.filter((l) => {
    if (query) {
      const q = query.toLowerCase();
      const matchDetails = l.details?.toLowerCase().includes(q);
      const matchActor = l.actorName?.toLowerCase().includes(q);
      const matchResource = l.resourceId ? l.resourceId.toLowerCase().includes(q) : false;
      if (!matchDetails && !matchActor && !matchResource) return false;
    }
    if (actionFilter !== 'all' && l.action !== actionFilter) {
      return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 space-y-4 shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/20 text-primary-300 border border-primary-500/30 text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-primary-400" />
          <span>Enterprise Healthcare Security Architecture</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          의료 데이터 5계층 격리 모델 & 감사 추적 시스템
        </h1>

        <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
          외국인 환자의 여권번호, 진단서 원본, 건강 정보는 공공 병원 DB 및 외부 API와 완전히 분리된 전용 보안 볼트에 암호화 저장되며, 모든 접근은 불변 감사 로그로 기록됩니다.
        </p>
      </div>

      {/* 5-TIER DATA SEPARATION MODEL */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
              Logical Data Separation
            </span>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5">
              5단계 데이터 격리 및 접근 제어 구조
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Tier 1 */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded inline-block border border-emerald-200">
              Tier 1 · PUBLIC / B2B
            </div>
            <h3 className="text-sm font-bold text-slate-900">공공 병원 DB</h3>
            <p className="text-[11px] text-slate-500">
              병원명, 국가/도시, 진료과목, 병상수, 정부 인허가 번호, JCI 인증
            </p>
          </div>

          {/* Tier 2 */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded inline-block border border-blue-200">
              Tier 2 · PRIVATE BIZ
            </div>
            <h3 className="text-sm font-bold text-slate-900">유치사업자 정보</h3>
            <p className="text-[11px] text-slate-500">
              사업자등록번호, 대표자명, 담당자 연락처, 인허가 증빙 서류
            </p>
          </div>

          {/* Tier 3 */}
          <div className="bg-white p-5 rounded-2xl border border-amber-200 bg-amber-50/20 shadow-xs space-y-2">
            <div className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded inline-block border border-amber-200">
              Tier 3 · PRIVATE PATIENT
            </div>
            <h3 className="text-sm font-bold text-slate-900">환자 기본 인적사항</h3>
            <p className="text-[11px] text-slate-600">
              성명, 생년월일, 국적, 이메일, 전화번호, 여권번호 (마스킹)
            </p>
          </div>

          {/* Tier 4 */}
          <div className="bg-white p-5 rounded-2xl border border-rose-200 bg-rose-50/20 shadow-xs space-y-2">
            <div className="text-xs font-bold text-rose-800 bg-rose-50 px-2 py-0.5 rounded inline-block border border-rose-200">
              Tier 4 · SENSITIVE VAULT
            </div>
            <h3 className="text-sm font-bold text-slate-900">민감 의료정보</h3>
            <p className="text-[11px] text-slate-600">
              주요 증상, 진단서 원본, 병리검사지, 처방전, 영상자료, 다국어 번역
            </p>
          </div>

          {/* Tier 5 */}
          <div className="bg-white p-5 rounded-2xl border border-purple-200 bg-purple-50/20 shadow-xs space-y-2">
            <div className="text-xs font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded inline-block border border-purple-200">
              Tier 5 · AUTH SECURITY
            </div>
            <h3 className="text-sm font-bold text-slate-900">인증 및 토큰</h3>
            <p className="text-[11px] text-slate-600">
              패스워드 해시 (Argon2), MFA 시크릿, API 키, 세션 서명
            </p>
          </div>
        </div>
      </div>

      {/* AUDIT LOG EXPLORER */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">실시간 보안 감사 로그 (Security Audit Trail)</h3>
            <p className="text-xs text-slate-500">
              환자 열람, 민감 식별자 마스킹 해제, 번역본 승인 등 모든 작업이 불변 감사 로그로 보관됩니다.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">작업 유형 (전체)</option>
              <option value="PATIENT_VIEW">PATIENT_VIEW (환자 조회)</option>
              <option value="PATIENT_CREATE">PATIENT_CREATE (신규 등록)</option>
              <option value="TRANSLATION_REVIEW">TRANSLATION_REVIEW (번역 검수)</option>
              <option value="DOCUMENT_VIEW">DOCUMENT_VIEW (서류 열람)</option>
              <option value="CANDIDATE_HOSPITAL_ADD">CANDIDATE_HOSPITAL_ADD (후보 병원 등록)</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">타임스탬프 (UTC+9)</th>
                <th className="py-3.5 px-4">작업자 (Actor)</th>
                <th className="py-3.5 px-4">Action</th>
                <th className="py-3.5 px-4">Resource</th>
                <th className="py-3.5 px-4">감사 상세 내역 (Sanitized)</th>
                <th className="py-3.5 px-4">접속 IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                    {log.timestamp}
                  </td>
                  <td className="py-3.5 px-4 font-sans font-semibold text-slate-800">
                    <div>{log.actorName}</div>
                    <span className="text-[10px] text-slate-400 font-mono">{log.actorRole}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-800 border border-slate-200">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-sans">
                    <span className="text-primary-600 font-bold font-mono">{log.resourceId}</span>
                    <span className="text-slate-400 text-[10px] block font-mono">{log.resourceType}</span>
                  </td>
                  <td className="py-3.5 px-4 font-sans text-slate-700 text-xs">
                    {log.details}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                    {log.ipAddress}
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
