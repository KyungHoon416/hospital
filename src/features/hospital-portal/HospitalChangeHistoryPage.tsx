import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { storage } from '../../services/storage';
import { HospitalChangeRequest } from '../../types';
import {
  History,
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
  ArrowRight,
  Eye,
  FileText,
  Building
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';

export const HospitalChangeHistoryPage: React.FC = () => {
  const { currentHospital, navigate } = useAuth();
  const requests = storage.getChangeRequests();
  const [selectedRequest, setSelectedRequest] = useState<HospitalChangeRequest | null>(null);

  const getStatusBadge = (status: any) => {
    const s = String(status).toLowerCase();
    if (s.includes('approve')) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          승인 완료
        </span>
      );
    }
    if (s.includes('reject')) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
          <XCircle className="w-3.5 h-3.5 text-red-600" />
          반려됨
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
        <Clock className="w-3.5 h-3.5 text-amber-600" />
        심사 대기 중
      </span>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
            Audit & Change History
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            데이터 변경 심사 이력
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            병원 정보 변경 요청의 심사 상태, 이전 값 및 승인 결과를 투명하게 확인합니다.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('hospital-profile')}
          >
            프로필 관리로 돌아가기
          </Button>
        </div>
      </div>

      {/* Change Requests Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] text-slate-500 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">요청 ID</th>
                <th className="py-3.5 px-4">대상 항목</th>
                <th className="py-3.5 px-4">이전 데이터 (Previous)</th>
                <th className="py-3.5 px-4">요청된 변경값 (New)</th>
                <th className="py-3.5 px-4">심사 상태</th>
                <th className="py-3.5 px-4">요청 일시</th>
                <th className="py-3.5 px-4 text-right">상세</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-700">
                    {req.id}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    {req.fieldLabel}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-500 max-w-xs truncate">
                    {req.oldValue}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-primary-700 max-w-xs truncate">
                    {req.newValue}
                  </td>
                  <td className="py-3.5 px-4">
                    {getStatusBadge(req.status)}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">
                    {req.requestedAt}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedRequest(req)}
                      leftIcon={<Eye className="w-3.5 h-3.5" />}
                    >
                      변경내용 보기
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Diff Preview Modal */}
      <Modal
        isOpen={!!selectedRequest}
        onClose={() => setSelectedRequest(null)}
        title="변경 요청 상세 및 데이터 Diff 비교"
        maxWidth="lg"
        footer={
          <Button variant="outline" onClick={() => setSelectedRequest(null)}>
            닫기
          </Button>
        }
      >
        {selectedRequest && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div>
                <span className="text-[11px] text-slate-400 block font-semibold">대상 병원 / 항목</span>
                <strong className="text-slate-900 text-sm">{selectedRequest.hospitalName} - {selectedRequest.fieldLabel}</strong>
              </div>
              <div>
                {getStatusBadge(selectedRequest.status)}
              </div>
            </div>

            {/* Side-by-Side Diff Box */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl border border-red-200 bg-red-50/50">
                <span className="text-[11px] font-bold uppercase text-red-600 tracking-wider block mb-1">
                  이전 데이터 (Previous Value)
                </span>
                <div className="font-mono text-xs text-red-950 font-semibold break-all bg-white p-2.5 rounded-lg border border-red-100">
                  {selectedRequest.oldValue}
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/50">
                <span className="text-[11px] font-bold uppercase text-emerald-600 tracking-wider block mb-1">
                  요청된 변경값 (Requested New Value)
                </span>
                <div className="font-mono text-xs text-emerald-950 font-bold break-all bg-white p-2.5 rounded-lg border border-emerald-100">
                  {selectedRequest.newValue}
                </div>
              </div>
            </div>

            {/* Admin Review Note if any */}
            {selectedRequest.adminNote && (
              <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-200 space-y-1">
                <strong className="text-blue-900 font-bold text-xs block">
                  관리자 심사 코멘트 ({selectedRequest.reviewedBy || '심사팀'})
                </strong>
                <p className="text-blue-800 text-xs leading-relaxed">
                  {selectedRequest.adminNote}
                </p>
                {selectedRequest.reviewedAt && (
                  <span className="text-[11px] text-blue-600 block mt-1">
                    심사 처리 시각: {selectedRequest.reviewedAt}
                  </span>
                )}
              </div>
            )}

            <div className="text-[11px] text-slate-400">
              요청자: {selectedRequest.requestedBy} • 신청 일시: {selectedRequest.requestedAt}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
