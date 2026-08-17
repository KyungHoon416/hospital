import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { storage } from '../../services/storage';
import { patientService } from '../../services/patientService';
import { DocumentCategory, TranslationStatus } from '../../types';
import {
  FileText,
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  ShieldCheck,
  Globe2,
  Lock,
  Upload
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { TranslationStatusBadge } from '../../components/common/Badge';

export const MedicalDocumentsPage: React.FC = () => {
  const { navigate } = useAuth();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showUploadModal, setShowUploadModal] = useState(false);

  const documents = storage.getDocuments();

  const filtered = documents.filter((doc) => {
    if (query && !doc.fileName.toLowerCase().includes(query.toLowerCase()) && !doc.patientId.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    if (typeFilter !== 'all' && doc.documentType !== typeFilter) {
      return false;
    }
    if (statusFilter !== 'all' && doc.translationStatus !== statusFilter) {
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
              Encrypted Medical Vault
            </span>
            <span className="text-xs font-semibold text-slate-500">
              총 {documents.length}건 보관 중
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            환자 의료자료 및 진단서 보관소
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="md"
            onClick={() => setShowUploadModal(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            의료자료 신규 업로드
          </Button>
        </div>
      </div>

      {/* Filter Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="파일명 또는 Patient ID 검색..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">자료 구분 (전체)</option>
              <option value="진단서">진단서</option>
              <option value="검사결과">검사결과 (MRI/CT/조직검사)</option>
              <option value="처방전">처방전</option>
              <option value="영상검사">영상검사 (DICOM/X-ray)</option>
              <option value="진료기록">진료기록</option>
              <option value="기타">기타 자료</option>
            </select>
          </div>

          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">번역 상태 (전체)</option>
              <option value="REVIEWED">검수 완료 (REVIEWED)</option>
              <option value="AUTO_TRANSLATED">자동번역 완료 (AUTO_TRANSLATED)</option>
              <option value="TRANSLATING">번역 중 (TRANSLATING)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 space-y-4 hover:border-primary-300 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center font-bold text-xs">
                  PDF
                </div>
                <TranslationStatusBadge status={doc.translationStatus} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 line-clamp-1" title={doc.fileName}>
                  {doc.fileName}
                </h3>
                <div className="text-xs text-slate-500 mt-0.5">
                  구분: <strong>{doc.documentType}</strong> · 크기: {doc.fileSize}
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span>환자 ID: <strong className="text-primary-600 font-mono">{doc.patientId}</strong></span>
                  <span>원문: {doc.originalLanguage}</span>
                </div>
                {doc.translatedText && (
                  <p className="text-slate-800 line-clamp-2 text-[11px] font-medium pt-1 border-t border-slate-200/60">
                    {doc.translatedText}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[10px] text-slate-400 font-mono">
                {doc.uploadedAt}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('patient-detail', doc.patientId)}
                >
                  환자 보기
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => showToast('안전 다운로드', '암호화 서명된 일회용 URL을 통해 다운로드가 시작됩니다.', 'info')}
                  leftIcon={<Download className="w-3.5 h-3.5" />}
                >
                  다운로드
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full space-y-4">
            <h3 className="text-lg font-bold text-slate-900">의료자료 신규 업로드</h3>

            <div className="p-6 border-2 border-dashed border-slate-300 rounded-2xl text-center bg-slate-50">
              <Upload className="w-8 h-8 text-primary-500 mx-auto mb-2" />
              <div className="text-xs font-bold text-slate-800">
                진단서, 검사결과지 PDF를 드래그하여 놓으세요
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                KMS 암호화 저장소에 즉시 전송됩니다
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setShowUploadModal(false)}>
                닫기
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setShowUploadModal(false);
                  showToast('업로드 완료', '의료자료가 정상 등록되어 번역 큐에 등록되었습니다.', 'success');
                }}
              >
                업로드 완료
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
