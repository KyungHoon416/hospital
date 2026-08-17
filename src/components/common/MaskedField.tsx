import React, { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { auditService } from '../../services/auditService';
import { useToast } from '../../context/ToastContext';

interface MaskedFieldProps {
  label?: string;
  value: string;
  maskLength?: number;
  resourceId?: string;
  resourceType?: string;
}

export const MaskedField: React.FC<MaskedFieldProps> = ({
  label,
  value,
  maskLength = 4,
  resourceId = 'PAT-0001',
}) => {
  const [isUnmasked, setIsUnmasked] = useState(false);
  const { showToast } = useToast();

  const getMaskedText = (str: string) => {
    if (!str || str.length <= maskLength) return '****';
    const visible = str.substring(0, str.length - maskLength);
    return `${visible}${'*'.repeat(maskLength)}`;
  };

  const handleToggle = () => {
    if (!isUnmasked) {
      auditService.log({
        action: 'PATIENT_VIEW',
        resourceType: 'Patient',
        resourceId,
        details: `민감 식별자 마스킹 해제 조회 (${label || '여권번호'})`,
      });
      showToast('민감정보 열람 기록', '보안 규정에 따라 식별자 열람 이력이 감사 로그에 기록되었습니다.', 'info');
    }
    setIsUnmasked(!isUnmasked);
  };

  return (
    <div className="inline-flex items-center gap-2 font-mono text-xs">
      <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
        {isUnmasked ? value : getMaskedText(value)}
      </span>
      <button
        type="button"
        onClick={handleToggle}
        className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary-600 hover:text-primary-700 bg-primary-50 hover:bg-primary-100 px-2 py-0.5 rounded transition-colors cursor-pointer"
        title="인가된 사용자만 열람 가능 (감사 로그 자동 기록)"
      >
        {isUnmasked ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
        <span>{isUnmasked ? '숨기기' : '보기'}</span>
      </button>
    </div>
  );
};
