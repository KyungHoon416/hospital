import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  ShieldCheck,
  CheckCircle2,
  Database,
  Search,
  Cpu,
  UserCheck,
  FileCheck2,
  Layers,
  ArrowRight,
  Sparkles,
  BarChart3
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { SourceTierBadge } from '../../components/common/Badge';

export const DataQualityPage: React.FC = () => {
  const { navigate } = useAuth();

  const pipelineSteps = [
    {
      step: '01',
      title: 'Data Collection (데이터 수집)',
      desc: '35개국 정부 보건부, 공공 의료기관 레지스트리, WHO, 공식 병원 웹사이트에서 다원화 수집.',
      icon: <Database className="w-5 h-5" />,
    },
    {
      step: '02',
      title: 'Normalization (표준화)',
      desc: '국가별로 상이한 병원 유형, 주소 체계, 진료과목 명칭을 국제 표준 데이터 스키마로 정규화.',
      icon: <Layers className="w-5 h-5" />,
    },
    {
      step: '03',
      title: 'Duplicate Detection (중복 제거)',
      desc: '지리 좌표, 법인 등록번호 및 공식 전화번호 기반 고유 엔티티 매칭으로 중복 병원 제거.',
      icon: <Search className="w-5 h-5" />,
    },
    {
      step: '04',
      title: 'Source Comparison (교차 대조)',
      desc: '정부 DB와 병원 제출 데이터 간의 병상수, 라이선스 번호, 진료과 일치 여부 비교.',
      icon: <FileCheck2 className="w-5 h-5" />,
    },
    {
      step: '05',
      title: 'AI Validation (이상치 탐지)',
      desc: '과거 데이터 추세 및 지역별 의료 인프라 밀도 분석을 통한 이상치(Anomaly) 자동 필터링.',
      icon: <Cpu className="w-5 h-5" />,
    },
    {
      step: '06',
      title: 'Human Review (전문가 심사)',
      desc: '의료정보 데이터 전문 심사역이 첨부 서류 원본 및 공식 웹사이트 최종 육안 검증.',
      icon: <UserCheck className="w-5 h-5" />,
    },
    {
      step: '07',
      title: 'Verified Hospital Data (공인 DB)',
      desc: '검증 스코어(0~100) 부여 및 기업 고객 대상 검색·API·Dataset 서비스로 안전하게 배포.',
      icon: <ShieldCheck className="w-5 h-5" />,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-primary-600 bg-primary-50 px-3 py-1 rounded-full border border-primary-200">
          Data Integrity & Governance
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          데이터 수집 및 7단계 다중 검증 파이프라인
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          공공 수집 데이터와 병원 담당자 직접 제출 정보를 다중 교차 검증하여,
          엔터프라이즈 비즈니스 고객에게 가장 신뢰할 수 있는 의료기관 인텔리전스를 제공합니다.
        </p>
      </div>

      {/* 7-Stage Verification Pipeline Diagram */}
      <section className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-10 space-y-8">
        <div>
          <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
            Lifecycle Workflow
          </span>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            7단계 데이터 정제 및 검증 라이프사이클
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            데이터 수집부터 공인 DB 반영까지 엄격한 데이터 품질 관리 파이프라인을 거칩니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pipelineSteps.map((item, idx) => (
            <div
              key={item.step}
              className={`p-5 rounded-2xl border space-y-3 transition-all ${
                idx === 6
                  ? 'bg-emerald-50/60 border-emerald-300 md:col-span-2 lg:col-span-1 shadow-sm'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-extrabold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                  STEP {item.step}
                </span>
                <div className={`p-2 rounded-xl ${idx === 6 ? 'bg-emerald-600 text-white' : 'bg-primary-500 text-white'}`}>
                  {item.icon}
                </div>
              </div>

              <h3 className="font-bold text-sm text-slate-900">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Source Tiers Breakdown */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900">
            데이터 소스 계층 구조 (Source Tiers)
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            정보의 출처별로 신뢰도 가중치를 부여하여 검증 스코어(Verification Score)를 산출합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tier A */}
          <div className="bg-white p-6 rounded-2xl border border-primary-200 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-md border border-primary-200">
                Tier A (최고 신뢰도)
              </span>
              <span className="text-xs font-bold text-emerald-600">가중치 100%</span>
            </div>

            <h3 className="text-lg font-bold text-slate-900">정부 및 공식 인가 데이터</h3>

            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span>각국 보건복지부 / 보건당국 공식 DB</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span>의료기관 개설허가증 및 사업자등록증 원본</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-600 flex-shrink-0" />
                <span>병원 공식 도메인 웹사이트</span>
              </li>
            </ul>
          </div>

          {/* Tier B */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200">
                Tier B (국제 공인)
              </span>
              <span className="text-xs font-bold text-sky-600">가중치 85%</span>
            </div>

            <h3 className="text-lg font-bold text-slate-900">국제 인증 및 학술 협회</h3>

            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-600 flex-shrink-0" />
                <span>JCI (Joint Commission International)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-600 flex-shrink-0" />
                <span>ISO 국제 표준화 기구 인증</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-600 flex-shrink-0" />
                <span>세계보건기구 (WHO) 및 대한병원협회 등</span>
              </li>
            </ul>
          </div>

          {/* Tier C */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-300">
                Tier C (보조 탐색)
              </span>
              <span className="text-xs font-bold text-slate-500">가중치 60%</span>
            </div>

            <h3 className="text-lg font-bold text-slate-900">웹 크롤링 및 디렉터리</h3>

            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span>공공 검색 엔진 및 포털 지도 좌표</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span>의료기관 공개 디렉터리 데이터</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span>담당자 미인증 초기 크롤링 엔티티</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Verification Score Explanation */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-8 sm:p-12 space-y-6 shadow-xl">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary-400">
            Algorithmic Scoring
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold">
            Verification Score 산출 알고리즘
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            데이터 검증 스코어(0~100점)는 정부 공식 소스 일치도(40점), 첨부 라이선스 검증(25점),
            공식 연락처 유효성(15점), 도메인 소유권(10점) 및 이상치 검사 통과(10점)를 종합 합산하여 실시간 계산됩니다.
          </p>
        </div>

        <div className="pt-4 flex flex-wrap gap-4">
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate('hospital-search')}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            검증된 데이터베이스 검색하기
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="text-white hover:bg-slate-800"
            onClick={() => navigate('hospital-wizard')}
          >
            병원 정보 직접 등록/검증 신청
          </Button>
        </div>
      </section>
    </div>
  );
};
