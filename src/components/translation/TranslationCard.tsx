import React, { useState } from 'react';
import { TranslationRecord, LanguageCode, TranslationStatus } from '../../types';
import {
  Globe2,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileEdit,
  Eye,
  Sparkles,
  History,
  Check,
  RotateCcw,
  ShieldAlert
} from 'lucide-react';
import { Button } from '../common/Button';
import { useToast } from '../../context/ToastContext';
import { translationService } from '../../services/translationService';

interface TranslationCardProps {
  title: string;
  originalLanguage: LanguageCode;
  originalText: string;
  translatedLanguage: LanguageCode;
  translatedText: string;
  status: TranslationStatus;
  recordId?: string;
  showMedicalWarning?: boolean;
  onUpdate?: () => void;
}

export const TranslationCard: React.FC<TranslationCardProps> = ({
  title,
  originalLanguage,
  originalText,
  translatedLanguage = 'Korean',
  translatedText,
  status,
  recordId,
  showMedicalWarning = true,
  onUpdate,
}) => {
  const { showToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [currentTranslatedText, setCurrentTranslatedText] = useState(translatedText);
  const [currentStatus, setCurrentStatus] = useState<TranslationStatus>(status);
  const [showOriginalModal, setShowOriginalModal] = useState(false);

  const handleApprove = () => {
    if (recordId) {
      translationService.reviewTranslation({
        recordId,
        reviewedBy: '이지은 수석 코디네이터 (검수완료)',
        editedText: currentTranslatedText,
      });
    }
    setCurrentStatus('REVIEWED');
    setIsEditing(false);
    showToast('검수 완료 승인', '전문 인력 검수가 완료되어 상태가 [검수완료]로 업데이트되었습니다.', 'success');
    if (onUpdate) onUpdate();
  };

  const handleSaveEdit = () => {
    if (recordId) {
      translationService.reviewTranslation({
        recordId,
        reviewedBy: '이지은 수석 코디네이터 (수정됨)',
        editedText: currentTranslatedText,
      });
    }
    setCurrentStatus('REVIEWED');
    setIsEditing(false);
    showToast('번역 수정 완료', '새로운 번역 버전이 저장되었습니다.', 'success');
    if (onUpdate) onUpdate();
  };

  const getStatusBadge = (st: TranslationStatus) => {
    switch (st) {
      case 'REVIEWED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            전문가 검수완료 (Reviewed)
          </span>
        );
      case 'REVIEW_REQUIRED':
      case 'AUTO_TRANSLATED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            Google 자동번역 · 검수 필요
          </span>
        );
      case 'TRANSLATING':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            번역 진행 중...
          </span>
        );
      case 'TRANSLATION_FAILED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200">
            번역 실패 (재시도 필요)
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
            미번역
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden transition-all">
      {/* Header */}
      <div className="p-4 sm:px-6 bg-slate-50/80 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Globe2 className="w-4 h-4 text-primary-500" />
          <h4 className="font-bold text-sm text-slate-900">{title}</h4>
          <span className="text-[11px] font-semibold text-slate-500 font-mono">
            [{originalLanguage} → {translatedLanguage}]
          </span>
        </div>

        <div className="flex items-center gap-2">
          {getStatusBadge(currentStatus)}
          <span className="text-[10px] font-bold text-slate-400 bg-white px-2 py-0.5 rounded border border-slate-200">
            Google Cloud Translation
          </span>
        </div>
      </div>

      {/* Body: Dual Original & Translated Display */}
      <div className="p-5 sm:p-6 space-y-4">
        {/* Original Text Box (Never overwritten) */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            <span>원문 (Original) · {originalLanguage}</span>
            <span className="text-slate-400 font-mono">불변 데이터 보존됨</span>
          </div>
          <p className="text-xs text-slate-800 leading-relaxed whitespace-pre-wrap font-medium">
            {originalText || '(입력된 원문이 없습니다)'}
          </p>
        </div>

        {/* Divider */}
        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-slate-200"></div>
          <span className="flex-shrink mx-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-white px-2">
            다국어 자동번역 (Translation)
          </span>
          <div className="flex-grow border-t border-slate-200"></div>
        </div>

        {/* Translated Text Box (Editable with version preservation) */}
        <div className={`p-4 rounded-xl border space-y-2 transition-all ${
          currentStatus === 'REVIEWED'
            ? 'bg-emerald-50/40 border-emerald-200'
            : 'bg-amber-50/30 border-amber-200'
        }`}>
          <div className="flex items-center justify-between text-[11px] font-bold">
            <span className={currentStatus === 'REVIEWED' ? 'text-emerald-800' : 'text-amber-800'}>
              번역본 (Translated) · {translatedLanguage}
            </span>
            {currentStatus === 'REVIEWED' && (
              <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
                <Check className="w-3 h-3" /> 인력 검증 완료
              </span>
            )}
          </div>

          {isEditing ? (
            <textarea
              rows={3}
              value={currentTranslatedText}
              onChange={(e) => setCurrentTranslatedText(e.target.value)}
              className="w-full text-xs p-3 bg-white border border-primary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
            />
          ) : (
            <p className="text-xs text-slate-900 font-semibold leading-relaxed whitespace-pre-wrap">
              {currentTranslatedText || '(번역된 내용이 없습니다)'}
            </p>
          )}
        </div>

        {/* Medical Translation Safety Notice */}
        {showMedicalWarning && (
          <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-600">
            <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>
              <strong>안내:</strong> AI 자동번역 결과는 참고용이며, 진단명·약물·용량 등 중요 의료정보는 반드시 <strong>의료진 또는 공인 통역 인력의 확인</strong>을 거쳐야 합니다.
            </span>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="p-4 px-6 bg-slate-50/50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="text-[11px] text-slate-400">
          Google Translation Advanced Engine
        </div>

        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsEditing(false);
                  setCurrentTranslatedText(translatedText);
                }}
              >
                취소
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleSaveEdit}
                leftIcon={<Check className="w-3.5 h-3.5" />}
              >
                수정본 저장 및 검수완료
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
                leftIcon={<FileEdit className="w-3.5 h-3.5" />}
              >
                번역 수정
              </Button>
              {currentStatus !== 'REVIEWED' && (
                <Button
                  variant="success"
                  size="sm"
                  onClick={handleApprove}
                  leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                >
                  검수완료 승인
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
