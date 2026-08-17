import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import {
  Code2,
  Key,
  Shield,
  Zap,
  Copy,
  Check,
  Play,
  Terminal,
  Server,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Button } from '../../components/common/Button';

export const ApiPage: React.FC = () => {
  const { navigate } = useAuth();
  const { showToast } = useToast();

  const [copiedKey, setCopiedKey] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'curl' | 'typescript' | 'python'>('curl');
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [isLoadingApi, setIsLoadingApi] = useState(false);

  // Live test parameters
  const [paramCountry, setParamCountry] = useState('Japan');
  const [paramSpecialty, setParamSpecialty] = useState('Cardiology');
  const [paramLimit, setParamLimit] = useState(2);

  const mockApiKey = 'gmd_live_k889210_994a3bc194dfa18';

  const handleCopyKey = () => {
    navigator.clipboard?.writeText(mockApiKey);
    setCopiedKey(true);
    showToast('API Key 복사 완료', '클립보드에 복사되었습니다. 안전하게 보관하세요.', 'success');
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleTestApi = () => {
    setIsLoadingApi(true);
    setTimeout(() => {
      const mockResult = {
        status: 'success',
        code: 200,
        timestamp: '2026-08-17T05:30:12Z',
        pagination: {
          total: 1240,
          limit: paramLimit,
          page: 1,
        },
        data: [
          {
            hospitalId: 'HSP-0002',
            hospitalName: 'The University of Tokyo Hospital',
            englishName: 'The University of Tokyo Hospital',
            country: 'Japan',
            city: 'Tokyo',
            hospitalType: 'General Hospital (University)',
            specialties: ['Cardiology', 'Oncology', 'Neurology', 'Orthopedics'],
            licensedBeds: 1226,
            facilities: {
              icu: true,
              emergencyRoom: true,
              operatingRooms: 30,
              mri: true,
              ct: true,
              pet: true,
            },
            internationalCare: {
              available: true,
              internationalMedicalCenter: true,
              interpreterService: true,
              supportedLanguages: ['English', 'Japanese', 'Chinese'],
            },
            verified: true,
            verificationScore: 96,
            lastVerifiedAt: '2026-07-28',
            dataCompletenessScore: 94,
          },
          {
            hospitalId: 'HSP-0007',
            hospitalName: 'Osaka University Hospital',
            englishName: 'Osaka University Hospital',
            country: 'Japan',
            city: 'Osaka',
            hospitalType: 'University Hospital',
            specialties: ['Cardiology', 'Orthopedics', 'Neurosurgery'],
            licensedBeds: 1086,
            facilities: {
              icu: true,
              emergencyRoom: true,
              operatingRooms: 24,
              mri: true,
              ct: true,
            },
            internationalCare: {
              available: true,
              internationalMedicalCenter: false,
              supportedLanguages: ['Japanese', 'English'],
            },
            verified: true,
            verificationScore: 90,
            lastVerifiedAt: '2026-08-10',
            dataCompletenessScore: 88,
          }
        ]
      };
      setApiResponse(JSON.stringify(mockResult, null, 2));
      setIsLoadingApi(false);
      showToast('API 응답 수신 성공', '200 OK (38ms)', 'success');
    }, 400);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-bold border border-primary-200">
          <Code2 className="w-4 h-4 text-primary-600" />
          Enterprise Developer Platform
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Global Hospital REST API & Data Feed
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          표준화된 글로벌 35개국 12만개 의료기관 데이터를 기업용 REST API와 웹훅 피드로 실시간 연동하세요.
        </p>
      </div>

      {/* API Key Management Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Key className="w-5 h-5 text-primary-500" />
              Production API Key
            </h2>
            <p className="text-xs text-slate-500">
              API 요청 시 Bearer 토큰으로 헤더에 포함하여 호출합니다.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
              Rate Limit: 1,000 req/min
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 bg-slate-900 text-slate-200 rounded-xl font-mono text-xs overflow-x-auto">
          <span className="text-slate-500 select-none">Authorization: Bearer</span>
          <span className="flex-1 font-bold text-primary-300">{mockApiKey}</span>
          <button
            onClick={handleCopyKey}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center gap-1 text-[11px] cursor-pointer"
          >
            {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedKey ? '복사됨' : '복사'}</span>
          </button>
        </div>
      </div>

      {/* Interactive API Explorer */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary-600 bg-primary-50 px-2 py-0.5 rounded border border-primary-200 mr-2">
              GET
            </span>
            <span className="font-mono text-sm font-bold text-slate-900">
              /api/v1/hospitals
            </span>
            <p className="text-xs text-slate-500 mt-1">
              국가, 진료과목, 병상수 및 인증 여부 조건으로 검증된 의료기관 목록을 조회합니다.
            </p>
          </div>

          <Button
            variant="primary"
            size="md"
            isLoading={isLoadingApi}
            onClick={handleTestApi}
            leftIcon={<Play className="w-4 h-4" />}
          >
            Live Request 실행
          </Button>
        </div>

        {/* Query Params Config */}
        <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-slate-100 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">country</label>
            <input
              type="text"
              value={paramCountry}
              onChange={(e) => setParamCountry(e.target.value)}
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">specialty</label>
            <input
              type="text"
              value={paramSpecialty}
              onChange={(e) => setParamSpecialty(e.target.value)}
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">limit</label>
            <input
              type="number"
              value={paramLimit}
              onChange={(e) => setParamLimit(Number(e.target.value))}
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
            />
          </div>
        </div>

        {/* Code Snippets & Response Viewer */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 bg-slate-950 text-white font-mono text-xs">
          {/* Left: Request Snippet */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
              <span className="text-[11px] font-bold uppercase text-slate-300">Request Code</span>
              <div className="flex gap-2">
                {(['curl', 'typescript', 'python'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setSelectedLanguage(lang)}
                    className={`text-[11px] font-bold px-2 py-0.5 rounded cursor-pointer ${
                      selectedLanguage === lang
                        ? 'bg-primary-500 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <pre className="text-slate-300 text-[11px] leading-relaxed overflow-x-auto p-2 bg-slate-900 rounded-xl">
              {selectedLanguage === 'curl' &&
`curl -X GET "https://api.globalmedicaldata.io/v1/hospitals?country=${paramCountry}&specialty=${paramSpecialty}&limit=${paramLimit}" \\
  -H "Authorization: Bearer ${mockApiKey}" \\
  -H "Content-Type: application/json"`}

              {selectedLanguage === 'typescript' &&
`import axios from 'axios';

const response = await axios.get('https://api.globalmedicaldata.io/v1/hospitals', {
  params: { country: '${paramCountry}', specialty: '${paramSpecialty}', limit: ${paramLimit} },
  headers: { Authorization: 'Bearer ${mockApiKey}' }
});
console.log(response.data);`}

              {selectedLanguage === 'python' &&
`import requests

url = "https://api.globalmedicaldata.io/v1/hospitals"
headers = {"Authorization": "Bearer ${mockApiKey}"}
params = {"country": "${paramCountry}", "specialty": "${paramSpecialty}", "limit": ${paramLimit}}

response = requests.get(url, headers=headers, params=params)
print(response.json())`}
            </pre>
          </div>

          {/* Right: Response Viewer */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
              <span className="text-[11px] font-bold uppercase text-slate-300">Live JSON Response</span>
              <span className="text-[11px] text-emerald-400 font-bold">200 OK</span>
            </div>

            <pre className="text-emerald-400 text-[11px] leading-relaxed overflow-x-auto p-2 bg-slate-900 rounded-xl max-h-[300px]">
              {apiResponse ||
`// 'Live Request 실행' 버튼을 클릭하면
// 실제 정제된 글로벌 병원 JSON 데이터를 즉시 확인할 수 있습니다.`}
            </pre>
          </div>
        </div>
      </div>

      {/* Enterprise API Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center font-bold">
            <Key className="w-4 h-4" />
          </div>
          <h4 className="font-bold text-sm text-slate-900">API Key & Rotation</h4>
          <p className="text-xs text-slate-500">
            팀원별 API Key 발급 및 정기 무중단 키 롤링(Rotation) 정책 지원.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center font-bold">
            <Zap className="w-4 h-4" />
          </div>
          <h4 className="font-bold text-sm text-slate-900">High Throughput Rate</h4>
          <p className="text-xs text-slate-500">
            초당 최대 500+ QPS의 글로벌 CDN 엣지 분산 캐싱을 통한 빠른 응답속도.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center font-bold">
            <Shield className="w-4 h-4" />
          </div>
          <h4 className="font-bold text-sm text-slate-900">IP Whitelist Security</h4>
          <p className="text-xs text-slate-500">
            사내 고정 IP 대역에서만 API 호출을 허용하는 엔터프라이즈 화이트리스트.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center font-bold">
            <Server className="w-4 h-4" />
          </div>
          <h4 className="font-bold text-sm text-slate-900">Webhook Sync Feed</h4>
          <p className="text-xs text-slate-500">
            병원 신규 등록 및 인허가 변경 발생 시 귀사 서버로 실시간 이벤트 전송.
          </p>
        </div>
      </div>
    </div>
  );
};
