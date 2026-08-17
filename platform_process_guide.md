# 🌐 글로벌 의료 데이터 & 해외환자 관리 플랫폼 프로세스 가이드

> **Global Medical Data & Foreign Patient CRM Platform Master Guide**  
> 본 문서는 **Google Cloud Translation API(무료 티어)** 연동 가이드와 **웹 플랫폼의 전체 업무 프로세스(환자 등록 → 다국어 번역 → 의료자료 관리 → 병원 매핑 → 사후 관리)**를 총정리한 실무 설명서입니다.

---

## 📑 목차
1. [Google Cloud Translation API 연동 및 무료 티어 가이드](#1-google-cloud-translation-api-연동-및-무료-티어-가이드)
2. [전체 플랫폼 서비스 프로세스 맵 (End-to-End)](#2-전체-플랫폼-서비스-프로세스-맵-end-to-end)
3. [단계별 세부 운영 프로세스 (Step-by-Step)](#3-단계별-세부-운영-프로세스-step-by-step)
   - Step 1. 유치업자 / 기업회원 가입 및 인가
   - Step 2. 해외환자 신규 등록 (7단계 위저드)
   - Step 3. Google AI 자동번역 및 의료용어 사전(Glossary) 처리
   - Step 4. 의료자료(PDF/영상) 암호화 보관
   - Step 5. 후보 의료기관 검색 및 케이스 매핑
   - Step 6. 코디네이터 검수 및 병원 소견서 회신
   - Step 7. 사후 관리 및 감사 로그 기록
4. [역할별(Role) 권한 및 화면 가이드](#4-역할별role-권한-및-화면-가이드)
5. [데이터 보안 및 5계층 격리 프로세스](#5-데이터-보안-및-5계층-격리-프로세스)

---

## 1. Google Cloud Translation API 연동 및 무료 티어 가이드

### 1-1. 구글 번역 API 무료 혜택 (Free Tier)
Google Cloud Translation은 매달 일정량의 무료 사용량을 기본 제공합니다.

| 구분 | Google Cloud Translation 무료 혜택 | 초과 시 과금 (종량제) |
|---|---|---|
| **기본 무료 제공량** | **매월 500,000자 (50만 자) 무료** (매월 1일 갱신) | 100만 자당 $20 (약 27,000원) |
| **신규 가입 혜택** | GCP 신규 가입 시 **$300 무료 크레딧 (90일 유효)** 지급 | 크레딧 소진 전까지 100% 무료 |
| **환자 케이스 기준** | 환자 1명당 증상 설명(약 300자) 기준 **월 1,600명 이상 무료 번역 가능** | 스타트업/중소 유치업체는 상시 무료 범위 |

---

### 1-2. Google Cloud Translation API 발급 및 설정 5단계

```mermaid
sequenceDiagram
    autonumber
    actor Dev as 개발자/관리자
    participant GCP as Google Cloud Console
    participant Backend as 백엔드 서버 (Node.js/Python)
    participant Front as 프론트엔드 웹 (React)

    Dev->>GCP: 1. 프로젝트 생성 및 'Cloud Translation API' 활성화
    Dev->>GCP: 2. 서비스 계정(Service Account) 생성 및 비공개 키(JSON) 다운로드
    Dev->>Backend: 3. 백엔드 서버 환경변수에 키 등록 (.env)
    Front->>Backend: 4. 환자 증상 텍스트 번역 요청 (POST /api/translate)
    Backend->>GCP: 5. Google Translate API 호출 (Glossary 사전 치환)
    GCP-->>Backend: 6. 번역본 결과 반환
    Backend-->>Front: 7. 원본+번역본 분리 저장 후 화면 표시
```

#### [단계 1] Google Cloud Console 접속 및 프로젝트 생성
1. [Google Cloud Console (https://console.cloud.google.com/)](https://console.cloud.google.com/) 접속
2. 상단 프로젝트 선택창에서 **[새 프로젝트]** 클릭 → 프로젝트 이름 입력 (예: `global-medical-crm`)

#### [단계 2] Cloud Translation API 활성화
1. 좌측 메뉴 **[API 및 서비스]** → **[라이브러리]** 이동
2. 검색창에 `Cloud Translation API` 입력 후 선택
3. **[사용(Enable)]** 버튼 클릭

#### [단계 3] 서비스 계정 키(Service Account Key) 생성 (보안 권장)
1. **[IAM 및 관리자]** → **[서비스 계정]** 이동
2. **[+ 서비스 계정 만들기]** 클릭 (이름: `translation-service-account`)
3. 역할 부여: `Cloud Translation API 사용자 (roles/cloudtranslate.user)` 선택
4. 생성된 서비스 계정 클릭 → **[키]** 탭 → **[키 추가]** → **[새 키 만들기(JSON)]** 다운로드

#### [단계 4] 백엔드 환경변수 설정
> ⚠️ **보안 주의:** 구글 API 키나 JSON 키 파일을 프론트엔드(React 브라우저)에 직접 노출하면 탈취 위험이 있습니다. 반드시 **백엔드 서버 프록시**를 통과시켜야 합니다.

```bash
# 백엔드 서버 .env 파일
GOOGLE_APPLICATION_CREDENTIALS="credentials/google-translation-key.json"
GOOGLE_PROJECT_ID="global-medical-crm-12345"
```

#### [단계 5] 백엔드 API 연동 코드 예시 (Node.js)
```typescript
// backend/services/translationService.ts
import { TranslationServiceClient } from '@google-cloud/translate';

const translationClient = new TranslationServiceClient();

export async function translatePatientText(text: string, targetLanguage = 'ko', sourceLanguage?: string) {
  const request = {
    parent: `projects/${process.env.GOOGLE_PROJECT_ID}/locations/global`,
    contents: [text],
    mimeType: 'text/plain',
    sourceLanguageCode: sourceLanguage, // 자동 감지 시 생략 가능
    targetLanguageCode: targetLanguage,
  };

  const [response] = await translationClient.translateText(request);
  const translatedText = response.translations?.[0]?.translatedText || '';

  return {
    originalText: text,
    translatedText,
    detectedSourceLanguage: response.translations?.[0]?.detectedLanguageCode,
  };
}
```

---

## 2. 전체 플랫폼 서비스 프로세스 맵 (End-to-End)

```mermaid
flowchart TD
    subgraph S1["1단계: 유치사업자 인가"]
        A1[유치업자/기업 회원가입] --> A2[사업자등록증 & 유치업등록증 업로드]
        A2 --> A3[관리자 승인 심사]
        A3 --> A4[정식 CRM 계정 활성화]
    end

    subgraph S2["2단계: 외국인 환자 등록"]
        B1[7단계 등록 위저드 시작] --> B2[기본 인적사항 & 여권번호 입력]
        B2 --> B3[모국어 증상 & 희망 진료과 작성]
        B3 --> B4[진단서/검사결과 PDF 업로드]
        B4 --> B5[8종 법적 동의서 서명]
        B5 --> B6[전담 코디네이터 자동 배정]
    end

    subgraph S3["3단계: AI 번역 & 의료자료 관리"]
        C1[Google Translation API 자동번역] --> C2[의료용어 사전 Glossary 자동 치환]
        C2 --> C3[원문 100% 보존 + 번역본 듀얼 카드 생성]
        C3 --> C4[진단서 PDF 암호화 볼트 보관]
    end

    subgraph S4["4단계: 병원 검색 & 케이스 매핑"]
        D1[35개국 글로벌 병원 DB 검색] --> D2[진료과 / JCI인증 / 통역언어 필터링]
        D2 --> D3[환자 Case에 '후보 의료기관' 매핑]
        D3 --> D4[병원 국제진료센터에 검토 의뢰]
    end

    subgraph S5["5단계: 검수 & 진행 완료"]
        E1[코디네이터 전문 의학 번역 검수완료] --> E2[병원 진료 일정 & 소견서 회신]
        E2 --> E3[환자 입국 및 진료 진행]
        E3 --> E4[케이스 완료 처리 & 감사로그 보존]
    end

    S1 --> S2 --> S3 --> S4 --> S5
```

---

## 3. 단계별 세부 운영 프로세스 (Step-by-Step)

### Step 1. 유치업자 / 기업회원 가입 및 인가
1. **회원 유형 선택**: `[외국인환자 유치 관련 사업자]` 또는 `[의료기관 / 컨설팅]` 선택
2. **사업자 정보 입력**: 사업자등록번호, 법인명, 대표자명, 사업장 주소, 대표 홈페이지
3. **담당자 보안 볼트 정보**: 총괄 담당자 이름, 직통 이메일, 전화번호
4. **증빙 서류 제출**: 정부 공인 `외국인환자유치업 등록증` 또는 `사업자등록증` PDF 업로드
5. **관리자 승인**: 관리자 심사 후 `APPROVED` 상태로 전환되어 CRM 기능 개방

---

### Step 2. 해외환자 신규 등록 (7단계 위저드 프로세스)
코디네이터 또는 유치업체 담당자가 환자로부터 접수된 정보를 표준 7단계로 등록합니다:

* **1단계 (기본정보)**: `FP-2026-000128` 환자 고유 코드 자동 발급, 영문 여권명, 현지어 성명, 생년월일, 국적, 여권번호(암호화 격리)
* **2단계 (연락 및 언어)**: 모국어(베트남어/영어/중국어/러시아어/몽골어/아랍어 등), WhatsApp 계정, 의료통역사 필요 여부 체크
* **3단계 (진료 희망정보)**: 희망 진료과목(정형외과, 종양내과, 심장내과 등), 환자가 작성한 증상 원문, 현지 진단명, 현재 복약 상태, 희망 입국 시기
* **4단계 (의료자료 첨부)**: 현지 병원 진단서, MRI/CT 영상 판독지, 조직검사지(PDF/JPG) 업로드
* **5단계 (법적 동의서 8종)**: 
  1. 개인정보 수집·이용 동의
  2. 민감정보(여권번호 등) 처리 동의
  3. 건강정보 및 증상 처리 동의
  4. 의료자료 보관 및 다국어 번역 동의
  5. 제3자(후보 의료기관) 정보 제공 동의
  6. 국외 이전 고지 및 동의
  7. 서비스 운영 정보 처리 동의
  8. (선택) 마케팅 정보 수신 동의
* **6단계 (담당자 배정)**: 환자의 언어에 능통한 공인 의료관광 코디네이터 지정
* **7단계 (최종 확인)**: 자동저장된 드래프트 검토 후 최종 등록 완료

---

### Step 3. Google AI 자동번역 & 의료용어 사전(Glossary) 처리

1. **실시간 번역 파이프라인 가동**:
   - 환자가 작성한 베트남어/영어/러시아어 증상 텍스트가 접수되면 백엔드에서 Google Cloud Translation API를 자동 호출합니다.
2. **의료 표준용어 사전(Glossary) 우선 적용**:
   - `Orthopedics` → `정형외과`, `Chemotherapy` → `항암화학요법`, `Biopsy` → `조직생검` 등 사전에 등록된 표준 의학용어가 자동 치환됩니다.
3. **Dual Translation Box 표기**:
   - **상단 박스**: 환자 모국어 **원문 (Original Text)** — 영구 불변 보존
   - **하단 박스**: 한국어 **자동번역본 (Translated Text)** — 편집 가능
4. **번역 상태 관리 (Lifecycle)**:
   - `AUTO_TRANSLATED` (Google 자동번역 완료)
   - `REVIEW_REQUIRED` (의료진/코디네이터 검수 대기)
   - `REVIEWED` (전문 통역 코디네이터 최종 검수 완료 승인)
5. **의료 안전 안내문구 의무 노출**:
   - *"중요 의료정보는 의료진 또는 전문 인력의 확인이 필요합니다."*

---

### Step 4. 의료자료(PDF/영상) 암호화 보관
1. **자료 업로드**: 진단서, 검사결과지, 처방전 등 최대 50MB 파일 업로드
2. **KMS 암호화**: 파일은 Google Cloud Storage 보안 버킷에 AES-256으로 암호화 보관
3. **일회용 서명 URL (Signed URL)**: 파일 열람 시 15분간만 유효한 보안 링크를 생성하여 다운로드

---

### Step 5. 후보 의료기관 검색 및 케이스 매핑
1. **다차원 병원 DB 검색**: 
   - 국가, 지역, 진료과, 최소 병상수, JCI 인증 여부, 외국인 지원 언어(통역/해외보험) 필터링
2. **후보 의료기관(Candidate Hospitals) 등록**:
   - 검색된 병원 카드에서 `[환자 Case에 후보 등록]` 클릭
   - 해당 환자 상세 페이지의 **[후보의료기관]** 탭에 즉시 연동
   - 내부 검토 메모(예: *"서울대병원 정형외과 무릎 클리닉 1차 검토 의뢰"*) 작성
3. **윤리적 원칙**:
   - "AI가 최적 병원을 자동 추천한다"는 식의 의료법 위반성 과장 문구를 배제하고, 코디네이터가 수동 선별하는 **후보 기관 워크스페이스**로 운영

---

### Step 6. 코디네이터 검수 및 병원 소견서 회신
1. **증상 및 진단명 검수**:
   - 전담 코디네이터가 자동번역된 내용을 검토하고 필요시 문맥을 교정(`[번역 수정]`)한 뒤 `[검수완료 승인]` 클릭
   - 수정 이력은 `v1`, `v2` 형태로 버전 히스토리에 보존
2. **병원 검토 상태 전환**:
   - 케이스 상태를 `HOSPITAL_REVIEW`로 변경
   - 병원 국제진료센터로부터 예상 치료 일정, 견적, 입국 필요 서류 회신 수신

---

### Step 7. 사후 관리 및 감사 로그 기록
1. **진료 진행 및 완료**:
   - 환자 입국 및 진료 시 `IN_PROGRESS` → 완치 및 귀국 시 `COMPLETED`로 케이스 종결
2. **불변 감사 로그(Audit Log) 자동 기록**:
   - 환자 식별자 열람(`PATIENT_VIEW`), 여권번호 마스킹 해제, 진단서 다운로드(`DOCUMENT_DOWNLOAD`), 번역 검수(`TRANSLATION_REVIEW`) 등 모든 행위가 작업자명, IP, 타임스탬프와 함께 보존

---

## 4. 역할별(Role) 권한 및 화면 가이드

상단 **데모 역할 전환 바(Role Switcher)**를 통해 각 역할을 즉시 체험할 수 있습니다:

| 역할 (Role) | 주요 접근 화면 | 핵심 업무 기능 |
|---|---|---|
| **유치사업자 / 코디네이터**<br/>(`agency_member`) | • `/dashboard`<br/>• `/patient-list`<br/>• `/patient-wizard`<br/>• `/patient-detail`<br/>• `/documents`<br/>• `/translation-history` | 외국인 환자 등록, AI 자동번역 검수, 진단서 PDF 보관, 후보 병원 매핑, 환자 타임라인 관리 |
| **의료기관 회원**<br/>(`hospital_member`) | • `/hospital-profile`<br/>• `/hospital-search` | 병원 프로필 관리, 국제진료 인프라/언어 정보 업데이트, 정보 수정 요청(Change Request) |
| **시스템 관리자**<br/>(`admin`) | • `/admin-review`<br/>• `/security`<br/>• `/translation-usage` | 유치업자/병원 인증 심사, 번역 API 사용량 및 비용 모니터링, 실시간 보안 감사 로그 추적 |
| **일반 방문자**<br/>(`guest`) | • `/home`<br/>• `/hospital-search`<br/>• `/pricing` | 플랫폼 소개, 공개 병원 DB 검색, 7단계 품질 파이프라인 확인, 도입 문의 |

---

## 5. 데이터 보안 및 5계층 격리 프로세스

본 플랫폼은 환자의 민감정보와 공공 데이터를 5단계로 철저히 물리적/논리적 격리합니다:

```
┌────────────────────────────────────────────────────────────────────────┐
│ Tier 1 · PUBLIC / B2B     : 공공 병원 DB (병원명, 주소, 병상수, JCI, 진료과) │
├────────────────────────────────────────────────────────────────────────┤
│ Tier 2 · PRIVATE BIZ      : 유치사업자 사업자번호, 대표자, 인허가 서류        │
├────────────────────────────────────────────────────────────────────────┤
│ Tier 3 · PRIVATE PATIENT  : 환자 성명, 생년월일, 국적, 마스킹된 여권번호   │
├────────────────────────────────────────────────────────────────────────┤
│ Tier 4 · SENSITIVE VAULT  : 다국어 증상 원문, 진단서 원본, 병리검사지, 처방전│
├────────────────────────────────────────────────────────────────────────┤
│ Tier 5 · AUTH SECURITY    : 비밀번호 해시, API 인증 토큰, 세션 세부정보     │
└────────────────────────────────────────────────────────────────────────┘
```

* **여권번호 마스킹 기본 적용**: `M1234****`로 기본 마스킹되며, `[보기]` 버튼 클릭 시 인가된 사용자에게만 표시되고 감사 로그에 즉시 기록됩니다.
* **원문 의료정보 비노출 원칙**: 감사 로그(Audit Log)에는 *"환자 진단서 열람"*과 같은 메타데이터만 기록되며, 실제 증상이나 병명 등 민감 원문은 로그에 절대 남기지 않습니다.
