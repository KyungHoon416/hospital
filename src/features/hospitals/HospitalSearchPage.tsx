import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { storage } from '../../services/storage';
import { patientService } from '../../services/patientService';
import { Hospital, HospitalType } from '../../types';
import {
  Search,
  Filter,
  Building2,
  Globe2,
  ShieldCheck,
  Download,
  Plus,
  Eye,
  CheckCircle2,
  Bookmark,
  Layers,
  MapPin,
  Stethoscope,
  ChevronRight,
  ExternalLink,
  Lock
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { StatusBadge, ScoreGauge, SourceTierBadge } from '../../components/common/Badge';

export const HospitalSearchPage: React.FC = () => {
  const { navigate, selectedPatientId } = useAuth();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('all');
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [minBeds, setMinBeds] = useState(0);
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [hasIntlCare, setHasIntlCare] = useState(false);

  const [selectedHospitalForModal, setSelectedHospitalForModal] = useState<Hospital | null>(null);

  const hospitals = storage.getHospitals();
  const patients = storage.getPatients();

  const filtered = hospitals.filter((h) => {
    if (query && !h.name.toLowerCase().includes(query.toLowerCase()) && !h.englishName.toLowerCase().includes(query.toLowerCase()) && !h.city.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    if (countryFilter !== 'all' && h.country !== countryFilter) {
      return false;
    }
    if (specialtyFilter !== 'all' && !h.specialties.some((s) => s.toLowerCase().includes(specialtyFilter.toLowerCase()))) {
      return false;
    }
    if (h.beds < minBeds) {
      return false;
    }
    if (onlyVerified && h.verificationStatus !== 'verified') {
      return false;
    }
    if (hasIntlCare && !h.internationalCare.available) {
      return false;
    }
    return true;
  });

  const handleAddToCandidate = (hospital: Hospital, patientId: string) => {
    patientService.addCandidateHospital(patientId, hospital.id, `${hospital.name} 국제진료센터 연계 검토`);
    setSelectedHospitalForModal(null);
    showToast('후보 병원 등록 완료', `환자 케이스에 [${hospital.name}]이(가) 후보 의료기관으로 등록되었습니다.`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-md border border-primary-200">
              Verified Global Hospital DB
            </span>
            <span className="text-xs font-semibold text-slate-500">
              총 {filtered.length}개 기관 검색됨
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            글로벌 의료기관 데이터베이스 검색
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            환자의 진료과목과 언어 요구에 적합한 국내외 검증 상급의료기관을 검색하고 환자 Case에 매핑합니다.
          </p>
        </div>
      </div>

      {/* Main Grid: Left Faceted Filter, Right Results */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Filter Drawer */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 space-y-5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Filter className="w-4 h-4 text-primary-500" />
              다차원 필터 (Faceted Search)
            </h3>

            {/* Country */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">국가 (Country)</label>
              <select
                value={countryFilter}
                onChange={(e) => setCountryFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
              >
                <option value="all">전체 국가</option>
                <option value="대한민국">대한민국 (Korea)</option>
                <option value="미국">미국 (USA)</option>
                <option value="싱가포르">싱가포르 (Singapore)</option>
                <option value="일본">일본 (Japan)</option>
              </select>
            </div>

            {/* Specialty */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">진료과목 (Specialty)</label>
              <select
                value={specialtyFilter}
                onChange={(e) => setSpecialtyFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
              >
                <option value="all">전체 진료과</option>
                <option value="Oncology">Oncology (종양내과)</option>
                <option value="Cardiology">Cardiology (심장내과)</option>
                <option value="Orthopedics">Orthopedics (정형외과)</option>
                <option value="Neurosurgery">Neurosurgery (신경외과)</option>
                <option value="Internal Medicine">Internal Medicine (일반내과)</option>
              </select>
            </div>

            {/* Min Beds Slider */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                <span>최소 병상수</span>
                <span className="text-primary-600 font-mono">{minBeds}병상 이상</span>
              </div>
              <input
                type="range"
                min="0"
                max="2500"
                step="200"
                value={minBeds}
                onChange={(e) => setMinBeds(parseInt(e.target.value))}
                className="w-full accent-primary-500"
              />
            </div>

            {/* Checkboxes */}
            <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyVerified}
                  onChange={(e) => setOnlyVerified(e.target.checked)}
                  className="rounded text-primary-600 focus:ring-primary-500"
                />
                <span className="font-semibold text-slate-700">공식 인증 완료 기관만</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasIntlCare}
                  onChange={(e) => setHasIntlCare(e.target.checked)}
                  className="rounded text-primary-600 focus:ring-primary-500"
                />
                <span className="font-semibold text-slate-700">국제진료센터 보유 기관만</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right Hospital Cards List */}
        <div className="lg:col-span-3 space-y-4">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="병원명 (국문/영문), 도시, 주소 검색..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs shadow-card focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="space-y-4">
            {filtered.map((hospital) => (
              <div
                key={hospital.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 space-y-4 hover:border-primary-300 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <StatusBadge status={hospital.verificationStatus} />
                      <span className="text-xs font-mono font-bold text-slate-400">
                        {hospital.hospitalType}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {hospital.name}
                    </h3>
                    <div className="text-xs text-slate-500 font-medium">
                      {hospital.englishName} · {hospital.city}, {hospital.country}
                    </div>
                  </div>

                  <ScoreGauge score={hospital.verificationScore} size="sm" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">병상수</span>
                    <strong className="text-slate-900">{hospital.beds.toLocaleString()}병상</strong>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">국제진료 지원 언어</span>
                    <strong className="text-slate-900 truncate block">
                      {hospital.internationalCare.supportedLanguages.join(', ')}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">인허가 / JCI</span>
                    <strong className="text-slate-900">
                      {hospital.certifications.jci ? 'JCI 인증 획득' : '정부 공인 의료기관'}
                    </strong>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5">
                    {hospital.specialties.slice(0, 4).map((spec) => (
                      <span
                        key={spec}
                        className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedHospitalForModal(hospital)}
                      leftIcon={<Bookmark className="w-3.5 h-3.5 text-primary-600" />}
                    >
                      환자 Case에 후보 등록
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => navigate('hospital-detail', hospital.id)}
                      rightIcon={<ChevronRight className="w-3.5 h-3.5" />}
                    >
                      상세보기
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal: Map Hospital to Patient Case */}
      {selectedHospitalForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              후보 의료기관으로 매핑할 환자 Case 선택
            </h3>
            <p className="text-xs text-slate-500">
              선택한 의료기관: <strong>{selectedHospitalForModal.name}</strong> ({selectedHospitalForModal.englishName})
            </p>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {patients.map((p) => (
                <div
                  key={p.id}
                  onClick={() => handleAddToCandidate(selectedHospitalForModal, p.id)}
                  className="p-3.5 rounded-xl border border-slate-200 hover:bg-primary-50 hover:border-primary-300 transition-all cursor-pointer flex items-center justify-between text-xs"
                >
                  <div>
                    <strong className="text-slate-900 font-bold block">{p.name} ({p.patientCode})</strong>
                    <span className="text-slate-500 text-[11px]">{p.nationality} · {p.primaryLanguage}</span>
                  </div>
                  <Button variant="primary" size="sm">
                    매핑
                  </Button>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="outline" size="sm" onClick={() => setSelectedHospitalForModal(null)}>
                닫기
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
