import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import {
  Check,
  Sparkles,
  Building2,
  ShieldCheck,
  CreditCard,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';

export const PricingPage: React.FC = () => {
  const { navigate } = useAuth();
  const { showToast } = useToast();

  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState('Business');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryCompany, setInquiryCompany] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');

  const handleOpenInquiry = (tier: string) => {
    setSelectedTier(tier);
    setIsInquiryModalOpen(true);
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setIsInquiryModalOpen(false);
    showToast('도입 문의 접수 완료', '담당 세일즈 스페셜리스트가 24시간 이내에 견적서를 송부해 드립니다.', 'success');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-primary-600 bg-primary-50 px-3 py-1 rounded-full border border-primary-200">
          Transparent B2B Data Plans
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          글로벌 의료기관 데이터 플랜
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          초기 시장 리서치부터 대규모 데이터 파이프라인 연동까지, 기업의 데이터 요구 조건에 맞춘 최적의 플랜을 선택하세요.
        </p>
      </div>

      {/* 3 Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {/* Tier 1: Starter */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-card flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Starter Plan
              </span>
              <h2 className="text-2xl font-bold text-slate-900 mt-1">Starter</h2>
              <p className="text-xs text-slate-500 mt-1">
                초기 시장 조사 및 기초 의료기관 데이터 탐색 팀
              </p>
            </div>

            <div className="py-3 border-y border-slate-100">
              <span className="text-3xl font-black text-slate-900">가격 문의</span>
              <span className="text-xs text-slate-400 block mt-1">월 단위 / 연간 구독 협의</span>
            </div>

            <ul className="space-y-3 text-xs text-slate-700 font-medium">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span>글로벌 의료기관 기본 검색 (월 1,000건)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span>기본 필터링 (국가, 진료과, 병상수)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span>Excel / CSV 데이터 내보내기 (월 5회)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span>단일 사용자 계정</span>
              </li>
            </ul>
          </div>

          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => handleOpenInquiry('Starter')}
          >
            플랜 도입 문의
          </Button>
        </div>

        {/* Tier 2: Business (RECOMMENDED) */}
        <div className="bg-white rounded-3xl border-2 border-primary-500 p-8 shadow-card-hover flex flex-col justify-between space-y-6 relative">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary-500 text-white text-[11px] font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
            Recommended
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary-600">
                Business Plan
              </span>
              <h2 className="text-2xl font-bold text-slate-900 mt-1">Business</h2>
              <p className="text-xs text-slate-500 mt-1">
                데이터셋 구축 및 REST API 연동이 필요한 제약/의료기기/SaaS 기업
              </p>
            </div>

            <div className="py-3 border-y border-slate-100">
              <span className="text-3xl font-black text-primary-600">가격 문의</span>
              <span className="text-xs text-slate-400 block mt-1">가장 인기 있는 기업 전용 패키지</span>
            </div>

            <ul className="space-y-3 text-xs text-slate-800 font-medium">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span><strong>다차원 고급 검색</strong> (장비, ICU/ER, 국제진료)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span><strong>Custom Dataset 생성</strong> (최대 50개 세트)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span><strong>무제한 Excel / CSV</strong> 대량 내보내기</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span><strong>Production REST API</strong> (월 250,000 Call)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span>월간 신규/변경 병원 데이터 업데이트 피드</span>
              </li>
            </ul>
          </div>

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => handleOpenInquiry('Business')}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            비즈니스 플랜 문의하기
          </Button>
        </div>

        {/* Tier 3: Enterprise */}
        <div className="bg-slate-900 text-white rounded-3xl border border-slate-800 p-8 shadow-card flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Enterprise Custom
              </span>
              <h2 className="text-2xl font-bold text-white mt-1">Enterprise</h2>
              <p className="text-xs text-slate-400 mt-1">
                전체 글로벌 병원 DB 벌크 수집 및 실시간 웹훅 파이프라인 연동
              </p>
            </div>

            <div className="py-3 border-y border-slate-800">
              <span className="text-3xl font-black text-white">맞춤 견적</span>
              <span className="text-xs text-slate-400 block mt-1">데이터웨어하우스 직접 적재 지원</span>
            </div>

            <ul className="space-y-3 text-xs text-slate-300 font-medium">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span><strong>Full Global Database</strong> (35개국 12만개 전체)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span><strong>무제한 High-Throughput API</strong> & IP Whitelist</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span><strong>Snowflake / BigQuery</strong> 직접 피드 동기화</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>SAML SSO 및 사내 보안 감사 리포트</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>전담 데이터 엔지니어 및 SLA 99.9% 보장</span>
              </li>
            </ul>
          </div>

          <Button
            variant="secondary"
            size="lg"
            className="w-full bg-white text-slate-900 hover:bg-slate-100"
            onClick={() => handleOpenInquiry('Enterprise')}
          >
            엔터프라이즈 맞춤 상담
          </Button>
        </div>
      </div>

      {/* Inquiry Modal */}
      <Modal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
        title={`[${selectedTier}] 플랜 도입 문의`}
        footer={
          <>
            <Button variant="outline" onClick={() => setIsInquiryModalOpen(false)}>
              취소
            </Button>
            <Button variant="primary" onClick={handleSubmitInquiry}>
              문의 제출하기
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmitInquiry} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">회사 / 기관명 *</label>
            <input
              type="text"
              required
              value={inquiryCompany}
              onChange={(e) => setInquiryCompany(e.target.value)}
              placeholder="예: Novartis, Roche, IQVIA"
              className="w-full text-sm px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">업무용 이메일 *</label>
            <input
              type="email"
              required
              value={inquiryEmail}
              onChange={(e) => setInquiryEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full text-sm px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">문의 내용 및 필요 데이터 범위</label>
            <textarea
              rows={3}
              value={inquiryMessage}
              onChange={(e) => setInquiryMessage(e.target.value)}
              placeholder="관심 국가, 필요 진료과목 또는 API 호출 예상 트래픽"
              className="w-full text-xs px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
