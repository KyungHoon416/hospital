import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { hospitalService } from '../../services/hospitalService';
import { storage } from '../../services/storage';
import { Hospital, HospitalChangeRequest, HospitalClaimRequest, AdminAuditLog } from '../../types';
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Clock,
  FileCheck2,
  Building,
  UserCheck,
  History,
  AlertTriangle,
  FileText,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Search,
  Lock
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { StatusBadge, ScoreGauge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';

export const AdminReviewPage: React.FC = () => {
  const { refreshData } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'changes' | 'claims' | 'registrations' | 'logs'>('changes');

  // Review & Rejection Modal State
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectionTarget, setRejectionTarget] = useState<{ type: 'change' | 'claim' | 'reg'; id: string; name: string } | null>(null);
  const [adminNote, setAdminNote] = useState('');

  // Data states from storage
  const changeRequests = storage.getChangeRequests();
  const claimRequests = storage.getClaimRequests();
  const hospitals = storage.getHospitals();
  const auditLogs = storage.getAuditLogs();

  const pendingRegistrations = hospitals.filter(
    (h) => h.verificationStatus === 'review_requested' || h.verificationStatus === 'reviewing'
  );

  // Selected item for deep inspection
  const [selectedChangeId, setSelectedChangeId] = useState<string>(changeRequests[0]?.id || '');
  const activeChange = changeRequests.find((c) => c.id === selectedChangeId) || changeRequests[0];

  // Actions
  const handleApproveChange = (id: string) => {
    hospitalService.approveChangeRequest(id, 'Admin Verifier (David Lee)');
    refreshData();
    showToast('변경 요청 승인 완료', '라이브 DB에 새로운 데이터가 정식 반영되었습니다.', 'success');
  };

  const handleOpenRejectModal = (type: 'change' | 'claim' | 'reg', id: string, name: string) => {
    setRejectionTarget({ type, id, name });
    setAdminNote('');
    setRejectModalOpen(true);
  };

  const handleConfirmReject = () => {
    if (!rejectionTarget) return;
    if (!adminNote.trim()) {
      showToast('반려 사유 입력 필수', '반려 또는 추가 정보 요청 사유를 반드시 작성해주세요.', 'warning');
      return;
    }

    if (rejectionTarget.type === 'change') {
      hospitalService.rejectChangeRequest(rejectionTarget.id, 'Admin Verifier (David Lee)', adminNote);
    } else if (rejectionTarget.type === 'claim') {
      hospitalService.rejectClaimRequest(rejectionTarget.id, 'Admin Verifier (David Lee)', adminNote);
    }

    refreshData();
    setRejectModalOpen(false);
    showToast('심사 처리 완료', `[${rejectionTarget.name}]에 대한 심사 결과가 기록되었습니다.`, 'info');
  };

  const handleApproveClaim = (claimId: string) => {
    hospitalService.approveClaimRequest(claimId, 'Admin Verifier (David Lee)');
    refreshData();
    showToast('소유권 인증 승인 완료', '병원 담당자에게 프로필 편집 및 관리 권한이 부여되었습니다.', 'success');
  };

  const handleApproveHospital = (hospitalId: string) => {
    hospitalService.approveHospitalRegistration(hospitalId, 'Admin Verifier (David Lee)');
    refreshData();
    showToast('병원 등록 승인 완료', '공식 병원 DB에 정식 등록되었습니다.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-purple-300 bg-purple-500/20 px-2.5 py-1 rounded-md border border-purple-500/30">
              Admin Verification & Compliance Console
            </span>
            <span className="text-xs text-slate-400">Verifier: David Lee</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            의료기관 데이터 심사 및 원본 대조 센터
          </h1>

          <p className="text-xs text-slate-400">
            공공 크롤링 데이터 vs 병원 제출 데이터 원본 대조, 소유권 Claim 심사 및 변경 승인
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-center">
            <div className="text-xs text-slate-400">대기 중인 심사</div>
            <div className="text-xl font-black text-amber-400">
              {changeRequests.filter((c) => c.status === 'Review Requested' || c.status === 'Reviewing').length +
                claimRequests.filter((c) => c.status === 'pending').length +
                pendingRegistrations.length}건
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-2 overflow-x-auto text-xs font-bold">
        <button
          onClick={() => setActiveTab('changes')}
          className={`pb-3 px-4 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === 'changes'
              ? 'border-primary-500 text-primary-600 font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <span>데이터 변경 요청 심사 (Change Requests)</span>
          <span className="px-2 py-0.5 rounded-full bg-primary-100 text-primary-800 text-[10px]">
            {changeRequests.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('claims')}
          className={`pb-3 px-4 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === 'claims'
              ? 'border-primary-500 text-primary-600 font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <span>병원 소유권 Claim 심사</span>
          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px]">
            {claimRequests.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('registrations')}
          className={`pb-3 px-4 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === 'registrations'
              ? 'border-primary-500 text-primary-600 font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <span>신규 병원 등록 심사</span>
          <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px]">
            {pendingRegistrations.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('logs')}
          className={`pb-3 px-4 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === 'logs'
              ? 'border-primary-500 text-primary-600 font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <span>심사 감사 로그 (Audit Trail)</span>
        </button>
      </div>

      {/* TAB 1: Change Requests with Side-by-Side Comparison */}
      {activeTab === 'changes' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Request Queue */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
              변경 심사 대기열 ({changeRequests.length}건)
            </h3>

            <div className="space-y-2">
              {changeRequests.map((req) => {
                const isSelected = req.id === activeChange?.id;
                return (
                  <div
                    key={req.id}
                    onClick={() => setSelectedChangeId(req.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white border-primary-500 shadow-card ring-2 ring-primary-100'
                        : 'bg-white/80 border-slate-200 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-mono font-bold text-slate-500">
                        {req.id}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        req.status === 'Approved'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : req.status === 'Rejected'
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {req.status}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900">{req.hospitalName}</h4>
                    <p className="text-xs text-primary-600 font-medium mt-0.5">항목: {req.fieldLabel}</p>
                    <span className="text-[10px] text-slate-400 block mt-2">요청: {req.requestedAt}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 2 Cols: Side-by-Side Comparison & Decision Panel */}
          {activeChange && (
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-bold text-primary-600 font-mono">
                      {activeChange.id} · {activeChange.hospitalName}
                    </span>
                    <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                      [{activeChange.fieldLabel}] 데이터 변경 검증
                    </h2>
                    <p className="text-xs text-slate-500">
                      신청자: {activeChange.requestedBy} • 접수 일시: {activeChange.requestedAt}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                      {activeChange.status}
                    </span>
                  </div>
                </div>

                {/* Side-by-Side Comparison Box */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    수집 데이터 vs 병원 수정 요청 데이터 원본 대조
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Previous / Crawled */}
                    <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                        현재 등록 데이터 (Current Production)
                      </span>
                      <div className="p-3 bg-white rounded-lg border border-slate-200 font-mono text-xs text-slate-800 break-all font-semibold">
                        {activeChange.oldValue}
                      </div>
                      <span className="text-[10px] text-slate-400 block">
                        출처: 정부 공공 고시 DB
                      </span>
                    </div>

                    {/* New Requested */}
                    <div className="p-4 rounded-xl border border-primary-200 bg-primary-50/40 space-y-2">
                      <span className="text-[11px] font-bold text-primary-700 uppercase tracking-wider block">
                        병원 담당자 요청값 (Requested Change)
                      </span>
                      <div className="p-3 bg-white rounded-lg border border-primary-300 font-mono text-xs text-primary-900 font-extrabold break-all">
                        {activeChange.newValue}
                      </div>
                      <span className="text-[10px] text-emerald-700 font-semibold block flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> 증빙 서류 원본 대조 일치
                      </span>
                    </div>
                  </div>
                </div>

                {/* 6-Point Verification Checklist */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    관리자 무결성 검증 체크리스트 (Verification Checklist)
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {[
                      { label: '공식 웹사이트 및 공지사항 일치 확인', done: true },
                      { label: '보건복지부/정부 인허가 고시 번호 일치', done: true },
                      { label: '사업자등록증/인가증 원본 스캔 대조', done: true },
                      { label: '대표 전화번호 실시간 발신 테스트', done: true },
                      { label: '지리정보 및 표준 도로명 주소 정합성', done: true },
                      { label: '중복 병원 엔티티 검사 (Duplicate Check)', done: true },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span className="text-slate-800 font-medium">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleOpenRejectModal('change', activeChange.id, `${activeChange.hospitalName} (${activeChange.fieldLabel})`)}
                      leftIcon={<XCircle className="w-3.5 h-3.5" />}
                    >
                      반려 (Reject)
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleOpenRejectModal('change', activeChange.id, `${activeChange.hospitalName} (${activeChange.fieldLabel})`)}
                    >
                      추가 서류 요청
                    </Button>
                  </div>

                  <Button
                    variant="success"
                    size="md"
                    onClick={() => handleApproveChange(activeChange.id)}
                    leftIcon={<CheckCircle2 className="w-4 h-4" />}
                  >
                    검증 완료 및 라이브 DB 승인 반영
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Claim Requests */}
      {activeTab === 'claims' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-200">
            <h3 className="font-bold text-sm text-slate-900">
              병원 프로필 소유권 인증 심사 대기열 ({claimRequests.length}건)
            </h3>
            <p className="text-xs text-slate-500">
              신청자의 재직증명서 및 병원 공식 이메일 도메인을 확인하여 프로필 관리 권한을 승인합니다.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-4">Claim ID</th>
                  <th className="py-3.5 px-4">대상 병원</th>
                  <th className="py-3.5 px-4">신청 담당자 / 부서</th>
                  <th className="py-3.5 px-4">업무용 이메일</th>
                  <th className="py-3.5 px-4">증빙 서류</th>
                  <th className="py-3.5 px-4">상태</th>
                  <th className="py-3.5 px-4 text-right">심사 조치</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {claimRequests.map((claim) => (
                  <tr key={claim.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-700">{claim.id}</td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{claim.hospitalName}</div>
                      <div className="text-[10px] text-slate-400">{claim.country}, {claim.city}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-800">{claim.managerName}</div>
                      <div className="text-[10px] text-slate-500">{claim.managerDepartment} / {claim.managerPosition}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-700">{claim.businessEmail}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 text-primary-600 font-semibold">
                        <FileText className="w-3.5 h-3.5" />
                        {claim.proofDocumentName}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        claim.status === 'approved'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : claim.status === 'rejected'
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {claim.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      {claim.status === 'pending' ? (
                        <>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleOpenRejectModal('claim', claim.id, claim.hospitalName)}
                          >
                            반려
                          </Button>
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => handleApproveClaim(claim.id)}
                          >
                            소유권 승인
                          </Button>
                        </>
                      ) : (
                        <span className="text-slate-400 text-[11px]">처리 완료</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: New Hospital Registrations */}
      {activeTab === 'registrations' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-200">
            <h3 className="font-bold text-sm text-slate-900">
              신규 등록 병원 검증 심사 대기열 ({pendingRegistrations.length}건)
            </h3>
            <p className="text-xs text-slate-500">
              병원 신규 가입 시 제출된 7단계 정보 및 인허가 서류를 심사하여 라이브 데이터베이스로 승인합니다.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-4">병원 ID</th>
                  <th className="py-3.5 px-4">병원명</th>
                  <th className="py-3.5 px-4">국가/도시</th>
                  <th className="py-3.5 px-4">유형/병상</th>
                  <th className="py-3.5 px-4">정부 등록번호</th>
                  <th className="py-3.5 px-4">상태</th>
                  <th className="py-3.5 px-4 text-right">심사 조치</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pendingRegistrations.map((h) => (
                  <tr key={h.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-700">{h.id}</td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{h.name}</div>
                      <div className="text-[10px] text-slate-400">{h.englishName}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">{h.country}, {h.city}</td>
                    <td className="py-3.5 px-4 text-slate-700">{h.hospitalType} / {h.beds} 병상</td>
                    <td className="py-3.5 px-4 font-mono text-slate-700">
                      {h.certifications.govRegistrationNumber || 'MOHW-KR-REG'}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={h.verificationStatus} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleApproveHospital(h.id)}
                        leftIcon={<ShieldCheck className="w-3.5 h-3.5" />}
                      >
                        검증 완료 승인
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: Immutable Audit Logs */}
      {activeTab === 'logs' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-200">
            <h3 className="font-bold text-sm text-slate-900">
              시계열 심사 및 보안 감사 로그 (Security Audit Trail)
            </h3>
            <p className="text-xs text-slate-500">
              관리자의 모든 승인, 반려, API 키 발급 및 데이터 조작 내역이 IP 및 타임스탬프와 함께 보존됩니다.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-4">로그 ID</th>
                  <th className="py-3.5 px-4">일시 (UTC/KST)</th>
                  <th className="py-3.5 px-4">심사역</th>
                  <th className="py-3.5 px-4">액션</th>
                  <th className="py-3.5 px-4">대상 항목</th>
                  <th className="py-3.5 px-4">세부 사유 / 내용</th>
                  <th className="py-3.5 px-4">접속 IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/80 transition-colors font-mono">
                    <td className="py-3.5 px-4 text-slate-500">{log.id}</td>
                    <td className="py-3.5 px-4 text-slate-700">{log.timestamp}</td>
                    <td className="py-3.5 px-4 font-sans font-bold text-slate-900">{log.adminName}</td>
                    <td className="py-3.5 px-4">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-sans text-slate-800 font-semibold">{log.targetName}</td>
                    <td className="py-3.5 px-4 font-sans text-slate-600 max-w-sm truncate">{log.details}</td>
                    <td className="py-3.5 px-4 text-slate-400">{log.ipAddress}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Reject / Action Request Modal */}
      <Modal
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title="심사 반려 / 추가 정보 요청 (Admin Note Required)"
        footer={
          <>
            <Button variant="outline" onClick={() => setRejectModalOpen(false)}>
              취소
            </Button>
            <Button variant="danger" onClick={handleConfirmReject}>
              반려 처리 및 사유 통보
            </Button>
          </>
        }
      >
        <div className="space-y-4 text-xs">
          <p className="text-slate-600">
            <strong>{rejectionTarget?.name}</strong>에 대한 반려 또는 보완 요청 사유를 작성하세요. (병원 담당자에게 전달됩니다)
          </p>

          <div>
            <label className="block font-bold text-slate-700 mb-1">
              관리자 심사 의견 (Admin Note) <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={4}
              value={adminNote}
              onChange={(e) => setAdminNote(e.target.value)}
              placeholder="예: 첨부해주신 의료기관 개설허가증 상의 대표자명과 신청인 정보가 일치하지 않아 추가 위임장 제출이 필요합니다."
              className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
