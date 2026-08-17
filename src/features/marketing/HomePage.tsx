import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Users,
  Database,
  Globe2,
  FileText,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  Building,
  Activity,
  Layers,
  ChevronRight,
  FileCheck2,
  Lock
} from 'lucide-react';
import { Button } from '../../components/common/Button';

export const HomePage: React.FC = () => {
  const { navigate } = useAuth();

  return (
    <div className="space-y-16 pb-20">
      {/* 1. HERO SECTION WITH DASHBOARD PREVIEW */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-primary-50/20 to-[#F6F8FC] pt-14 pb-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headlines and CTAs */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-primary-200 shadow-xs text-xs font-bold text-primary-700">
                <Sparkles className="w-3.5 h-3.5 text-primary-500" />
                <span>B2B Foreign Patient CRM & Medical Intelligence</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.18]">
                해외환자 관리와 <br />
                글로벌 의료 데이터를 <br />
                <span className="text-primary-500">하나의 플랫폼에서</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                외국인 환자 등록, 의료자료 관리, Google 기반 다국어 자동번역,
                의료기관 데이터 검색을 하나의 업무환경에서 관리하세요.
              </p>

              {/* 3 CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  size="lg"
                  variant="primary"
                  onClick={() => navigate('patient-wizard')}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  서비스 시작하기
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate('hospital-search')}
                  leftIcon={<Database className="w-4 h-4" />}
                >
                  병원 데이터 보기
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  onClick={() => navigate('pricing')}
                >
                  도입 문의
                </Button>
              </div>

              <div className="flex items-center gap-4 pt-4 text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>외국인환자 유치업 표준 규정 준수</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-primary-600" />
                  <span>민감정보 암호화 및 감사 로그</span>
                </div>
              </div>
            </div>

            {/* Right Column: Professional Dashboard Live Preview */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-card-hover p-6 space-y-4 relative">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 text-xs font-bold text-slate-700">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                    <span>외국인 환자 케이스 실시간 현황</span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">LIVE PREVIEW</span>
                </div>

                {/* Mini Metric Bars */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[11px] text-slate-400 block font-bold">전체 등록 환자</span>
                    <strong className="text-lg font-black text-slate-900">1,284</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200">
                    <span className="text-[11px] text-amber-700 block font-bold">번역/검수 대기</span>
                    <strong className="text-lg font-black text-amber-700">21</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-primary-50/60 border border-primary-200">
                    <span className="text-[11px] text-primary-700 block font-bold">병원 검토 중</span>
                    <strong className="text-lg font-black text-primary-700">16</strong>
                  </div>
                </div>

                {/* Sample Case Item with Translation Preview */}
                <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">
                      FP-2026-000128 · Nguyen Van Minh (베트남)
                    </span>
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      검수 필요
                    </span>
                  </div>

                  <div className="text-[11px] text-slate-600 bg-white p-2.5 rounded-lg border border-slate-200 space-y-1">
                    <div className="text-slate-400 font-mono text-[11px]">원문 (Vietnamese):</div>
                    <div className="font-medium text-slate-800">"Tôi bị đau đầu gối phải kéo dài 6 tháng nay..."</div>
                    <div className="text-primary-600 font-mono text-[11px] pt-1 border-t border-slate-100">
                      Google 자동번역 (Korean):
                    </div>
                    <div className="font-semibold text-slate-900">"우측 무릎 통증 6개월 지속. ACL 파열 의증..."</div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                    <span>후보 병원: <strong>서울대병원, 세브란스</strong></span>
                    <span className="text-primary-600 font-bold">상세 케이스 보기 →</span>
                  </div>
                </div>

                {/* Hospital DB Mini card */}
                <div className="p-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-primary-400" />
                    <span>글로벌 35개국 120,000+ 병원 DB 연동</span>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-400">정부 DB 검증됨</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4 CORE SERVICE CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
            Core B2B Solutions
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            해외환자 유치 및 케어를 위한 4대 핵심 서비스
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Service 1 */}
          <div
            onClick={() => navigate('patient-list')}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card hover:border-primary-300 hover:shadow-card-hover transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-colors flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                외국인 환자 관리
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                해외환자의 기본정보, 진료 희망정보, 의료자료 및 진행상태를 통합 관리합니다.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary-600">
              <span>환자 목록 관리</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Service 2 */}
          <div
            onClick={() => navigate('hospital-search')}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card hover:border-primary-300 hover:shadow-card-hover transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-colors flex items-center justify-center font-bold">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                글로벌 병원 DB
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                국가, 지역, 진료과, 인증정보 등을 기준으로 의료기관 데이터를 검색합니다.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary-600">
              <span>병원 데이터 검색</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Service 3 */}
          <div
            onClick={() => navigate('translation-history')}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card hover:border-primary-300 hover:shadow-card-hover transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-colors flex items-center justify-center font-bold">
                <Globe2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                AI 자동번역
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Google Cloud Translation API를 활용하여 환자와 병원 간 다국어 정보를 자동 번역합니다.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary-600">
              <span>의료용어 사전 & 번역</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Service 4 */}
          <div
            onClick={() => navigate('documents')}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card hover:border-primary-300 hover:shadow-card-hover transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-colors flex items-center justify-center font-bold">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                의료자료 관리
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                진단서, 검사결과 및 기타 의료자료를 환자 Case별로 안전하게 관리합니다.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary-600">
              <span>자료 보관소</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. 3-PILLAR VALUE PROPOSITION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-primary-400">
              All-in-One Infrastructure
            </span>
            <h2 className="text-3xl font-extrabold mt-1">
              해외환자 유치 에이전시 및 의료기관을 위한 표준 업무 환경
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-800 border border-slate-700 space-y-3">
              <div className="text-2xl font-black text-primary-400">01</div>
              <h3 className="text-lg font-bold text-white">해외환자 관리 (CRM)</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                7단계 등록 위저드, 전담 코디네이터 배정, 8대 진행 상태 타임라인 및 7종 세부 법적 동의서 관리 지원.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-800 border border-slate-700 space-y-3">
              <div className="text-2xl font-black text-primary-400">02</div>
              <h3 className="text-lg font-bold text-white">글로벌 의료기관 데이터</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                정부 인허가 번호, JCI/ISO 인증, 병상수 및 외국인 진료 지원 언어를 기준으로 한 후보 의료기관 매핑.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-800 border border-slate-700 space-y-3">
              <div className="text-2xl font-black text-primary-400">03</div>
              <h3 className="text-lg font-bold text-white">다국어 자동번역</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Google Cloud Translation Advanced 연동, 원문 불변 보존, 의료용어 사전(Glossary) 및 전문가 검수 워크플로우.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
