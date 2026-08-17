import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { storage } from '../../services/storage';
import {
  Building2,
  Upload,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  FileText,
  Lock,
  Globe2,
  Users
} from 'lucide-react';
import { Button } from '../../components/common/Button';

export const BusinessSignUpPage: React.FC = () => {
  const { navigate, setRole } = useAuth();
  const { showToast } = useToast();
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: '글로벌 메디컬 케어 에이전시 (GMCA Korea)',
    registrationNumber: '214-88-00912',
    ceoName: '박준형',
    country: '대한민국 (Korea)',
    address: '서울특별시 강남구 테헤란로 152 강남파이낸스센터 18층',
    managerName: '이지은',
    managerEmail: 'jieun.lee@gmca-korea.com',
    managerPhone: '+82 02-555-8910',
    website: 'https://www.gmca-korea.com',
    industry: '외국인환자 유치 관련 사업자' as any,
    uploadedDocName: '외국인환자유치업_등록증_GMCA.pdf',
    purposes: ['해외환자 유치 및 케어', '의료통역 및 번역', '병원 매칭 지원'],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const agencies = storage.getAgencies();
    const newAgency = {
      id: `AGY-${Date.now()}`,
      name: formData.name,
      country: formData.country,
      registrationNumber: formData.registrationNumber,
      industry: formData.industry,
      website: formData.website,
      managerName: formData.managerName,
      managerDepartment: '해외환자 총괄 케어팀',
      managerPosition: '수석 팀장',
      managerEmail: formData.managerEmail,
      managerPhone: formData.managerPhone,
      purposes: formData.purposes,
      status: 'APPROVED' as any,
      verificationDocName: formData.uploadedDocName,
      coordinators: [
        {
          id: 'COORD-01',
          name: `${formData.managerName} 수석 코디네이터`,
          email: formData.managerEmail,
          phone: formData.managerPhone,
          languages: ['Vietnamese' as any, 'English' as any, 'Korean' as any],
          activePatientsCount: 1,
        }
      ]
    };

    storage.setAgencies([newAgency, ...agencies]);
    setRole('agency_member');
    showToast('기업회원 가입 및 인가 완료', '외국인환자 유치사업자 계정이 생성되어 CRM 대시보드로 이동합니다.', 'success');
    navigate('dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-bold border border-primary-200">
          <ShieldCheck className="w-4 h-4 text-primary-500" />
          <span>외국인환자 유치사업자 및 기업 회원 가입</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          기업 회원 및 유치 에이전시 등록
        </h1>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          외국인 환자 등록, 의료자료 관리 및 Google AI 자동번역 서비스를 이용하기 위한 정식 인가 절차입니다.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6 text-xs">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              1. 사업자 기본 정보
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">사업자명 (법인/상호명) *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">사업자등록번호 *</label>
                <input
                  type="text"
                  required
                  value={formData.registrationNumber}
                  onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">대표자 성명 *</label>
                <input
                  type="text"
                  required
                  value={formData.ceoName}
                  onChange={(e) => setFormData({ ...formData, ceoName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">사업 유형 (Business Type) *</label>
                <select
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value as any })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 font-bold"
                >
                  <option value="외국인환자 유치 관련 사업자">외국인환자 유치 관련 사업자</option>
                  <option value="병원">병원</option>
                  <option value="의료기관">의료기관</option>
                  <option value="의료 컨설팅">의료 컨설팅</option>
                  <option value="의료 데이터 기업">의료 데이터 기업</option>
                  <option value="기타">기타</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-slate-700 mb-1">사업장 주소 *</label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">대표 웹사이트 (Homepage)</label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">소재 국가 *</label>
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
          </div>

          {/* Manager Info */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center justify-between">
              <span>2. 총괄 담당자 정보 (Private Data)</span>
              <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                보안 볼트 격리
              </span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">담당자 성명 *</label>
                <input
                  type="text"
                  required
                  value={formData.managerName}
                  onChange={(e) => setFormData({ ...formData, managerName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">직통 이메일 *</label>
                <input
                  type="email"
                  required
                  value={formData.managerEmail}
                  onChange={(e) => setFormData({ ...formData, managerEmail: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">직통 전화번호 *</label>
                <input
                  type="tel"
                  required
                  value={formData.managerPhone}
                  onChange={(e) => setFormData({ ...formData, managerPhone: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
          </div>

          {/* Verification Doc */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">
              3. 사업자등록증 및 인허가 증빙 서류 첨부
            </h3>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-primary-500" />
                <div>
                  <div className="font-bold text-slate-900">{formData.uploadedDocName}</div>
                  <div className="text-[10px] text-slate-400">외국인환자유치업 등록증 (정부 공인) · 2.4 MB</div>
                </div>
              </div>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                검증 서류 첨부됨
              </span>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            <Button variant="outline" size="md" type="button" onClick={() => navigate('home')}>
              취소
            </Button>
            <Button variant="primary" size="lg" type="submit" rightIcon={<ArrowRight className="w-4 h-4" />}>
              기업회원 가입 및 CRM 시작
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
