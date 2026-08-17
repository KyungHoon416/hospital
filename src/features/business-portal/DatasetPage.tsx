import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { hospitalService } from '../../services/hospitalService';
import { Dataset, Hospital } from '../../types';
import {
  Layers,
  Plus,
  Download,
  Trash2,
  FileSpreadsheet,
  Code2,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Building,
  Sparkles
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { StatusBadge, ScoreGauge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';

export const DatasetPage: React.FC = () => {
  const { navigate, refreshData } = useAuth();
  const { showToast } = useToast();
  const [datasets, setDatasets] = useState<Dataset[]>(hospitalService.getDatasets());
  const [activeDatasetId, setActiveDatasetId] = useState<string>(datasets[0]?.id || 'DS-001');

  // Create Modal
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const activeDataset = datasets.find((d) => d.id === activeDatasetId) || datasets[0];

  // Resolve Hospital entities inside active dataset
  const allHospitals = hospitalService.getHospitals();
  const datasetHospitals = activeDataset
    ? allHospitals.filter((h) => activeDataset.hospitalIds.includes(h.id))
    : [];

  const handleCreateDataset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const created = hospitalService.createDataset({
      title: newTitle,
      description: newDescription,
      hospitalIds: ['HSP-0001', 'HSP-0002'],
    });

    const updated = hospitalService.getDatasets();
    setDatasets(updated);
    setActiveDatasetId(created.id);
    setIsCreateModalOpen(false);
    setNewTitle('');
    setNewDescription('');
    refreshData();
    showToast('Dataset 생성 완료', `[${created.title}] 커스텀 데이터셋이 생성되었습니다.`, 'success');
  };

  const handleRemoveHospital = (hospitalId: string) => {
    hospitalService.removeHospitalFromDataset(activeDatasetId, hospitalId);
    setDatasets(hospitalService.getDatasets());
    refreshData();
    showToast('병원 제거 완료', '데이터셋에서 해당 병원이 삭제되었습니다.', 'info');
  };

  const handleExportCSV = () => {
    if (!activeDataset) return;
    hospitalService.exportHospitalsToCSV(datasetHospitals, `${activeDataset.title.replace(/\s+/g, '_')}.csv`);
    showToast('CSV 다운로드 시작', `${datasetHospitals.length}개 의료기관 레코드가 성공적으로 내보내졌습니다.`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
            Custom Hospital Datasets
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            맞춤형 Custom Dataset 관리
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            비즈니스 분석 목적에 따라 관심 의료기관을 그룹화하고 Excel/CSV 내보내기 및 API와 연동합니다.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="md"
            onClick={() => setIsCreateModalOpen(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            새 Dataset 생성
          </Button>
        </div>
      </div>

      {/* Main Layout: Left Dataset Selector Tabs + Right Dataset Details & Hospital Table */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Datasets List */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
            내 데이터셋 목록 ({datasets.length}개)
          </h3>

          <div className="space-y-2">
            {datasets.map((ds) => {
              const isActive = ds.id === activeDatasetId;
              return (
                <div
                  key={ds.id}
                  onClick={() => setActiveDatasetId(ds.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white border-primary-500 shadow-card ring-2 ring-primary-100'
                      : 'bg-white/70 border-slate-200 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold font-mono text-primary-600 bg-primary-50 px-1.5 py-0.5 rounded">
                      {ds.id}
                    </span>
                    <span className="text-xs font-bold text-slate-700">
                      {ds.hospitalIds.length}개 기관
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-slate-900 mt-2 line-clamp-1">
                    {ds.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                    {ds.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Active Dataset Content */}
        <div className="lg:col-span-3 space-y-6">
          {activeDataset ? (
            <>
              {/* Active Dataset Overview Card */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-primary-600 font-mono">
                        {activeDataset.id}
                      </span>
                      <span className="text-xs text-slate-400">•</span>
                      <span className="text-xs text-slate-500">
                        최근 업데이트: {activeDataset.updatedAt}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">
                      {activeDataset.title}
                    </h2>
                    <p className="text-xs text-slate-600">
                      {activeDataset.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleExportCSV}
                      leftIcon={<Download className="w-4 h-4" />}
                    >
                      Excel / CSV 내보내기 ({datasetHospitals.length}건)
                    </Button>
                  </div>
                </div>

                {/* API Webhook / Sync snippet */}
                <div className="p-3.5 rounded-xl bg-slate-900 text-slate-300 font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="truncate">
                    <span className="text-primary-400 font-bold">GET</span> /api/v1/datasets/{activeDataset.id}/records
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-slate-800 text-xs py-1 self-start sm:self-auto"
                    onClick={() => {
                      navigator.clipboard?.writeText(`https://api.globalmedicaldata.io/v1/datasets/${activeDataset.id}/records`);
                      showToast('API URL 복사 완료', '클립보드에 엔드포인트가 복사되었습니다.', 'info');
                    }}
                  >
                    API 엔드포인트 복사
                  </Button>
                </div>
              </div>

              {/* Dataset Hospitals Table */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
                <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
                  <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider">
                    데이터셋 수록 병원 ({datasetHospitals.length}개)
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate('hospital-search')}
                    leftIcon={<Plus className="w-3.5 h-3.5" />}
                  >
                    병원 추가 검색
                  </Button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] text-slate-500 font-bold uppercase tracking-wider">
                        <th className="py-3 px-4">병원명</th>
                        <th className="py-3 px-4">국가 / 도시</th>
                        <th className="py-3 px-4">유형</th>
                        <th className="py-3 px-4">병상수</th>
                        <th className="py-3 px-4">검증 점수</th>
                        <th className="py-3 px-4">국제진료</th>
                        <th className="py-3 px-4 text-right">관리</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {datasetHospitals.map((h) => (
                        <tr key={h.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3.5 px-4">
                            <div
                              onClick={() => navigate('hospital-detail', h.id)}
                              className="font-bold text-slate-900 hover:text-primary-600 cursor-pointer"
                            >
                              {h.name}
                            </div>
                            <div className="text-[11px] text-slate-400">{h.englishName}</div>
                          </td>
                          <td className="py-3.5 px-4 text-slate-700">
                            {h.country}, {h.city}
                          </td>
                          <td className="py-3.5 px-4 text-slate-700">
                            {h.hospitalType}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-slate-800">
                            {h.beds.toLocaleString()} 병상
                          </td>
                          <td className="py-3.5 px-4">
                            <ScoreGauge score={h.verificationScore} size="sm" />
                          </td>
                          <td className="py-3.5 px-4">
                            {h.internationalCare.available ? (
                              <span className="text-emerald-700 font-semibold">지원 가능</span>
                            ) : (
                              <span className="text-slate-400">미지원</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => handleRemoveHospital(h.id)}
                              className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                              title="데이터셋에서 제거"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center">
              데이터셋을 선택하세요.
            </div>
          )}
        </div>
      </div>

      {/* Create Dataset Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="새 Custom Dataset 만들기"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
              취소
            </Button>
            <Button variant="primary" onClick={handleCreateDataset}>
              생성하기
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateDataset} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Dataset 명칭 *</label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="예: Japan Orthopedic Top Hospitals, Europe Oncology Centers"
              className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">설명 (Description)</label>
            <textarea
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              rows={3}
              placeholder="해당 데이터셋의 수집 목적 및 타깃 조건 설명"
              className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
