export type UserRole = 'guest' | 'agency_member' | 'hospital_member' | 'admin';

export type HospitalType =
  | '대학병원'
  | '종합병원'
  | '전문병원'
  | '병원'
  | '의원 / 클리닉'
  | '재활병원'
  | '요양병원'
  | '치과'
  | '기타';

export type VerificationStatus =
  | 'verified'
  | 'review_requested'
  | 'reviewing'
  | 'additional_info_required'
  | 'approved'
  | 'rejected'
  | 'draft'
  | 'unverified_crawl';

export type VisibilityLevel = 'PUBLIC' | 'BUSINESS_ONLY' | 'PRIVATE';

export type DocumentCategory =
  | '진단서'
  | '검사결과'
  | '처방전'
  | '영상검사'
  | '진료기록'
  | '기타';

export type TranslationStatus =
  | 'NOT_TRANSLATED'
  | 'TRANSLATING'
  | 'AUTO_TRANSLATED'
  | 'REVIEW_REQUIRED'
  | 'REVIEWED'
  | 'TRANSLATION_FAILED';

export type PatientCaseStatus =
  | 'REGISTERED'
  | 'DOCUMENT_REQUIRED'
  | 'TRANSLATING'
  | 'REVIEWING'
  | 'HOSPITAL_REVIEW'
  | 'ADDITIONAL_DOCUMENT_REQUIRED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED';

export type LanguageCode =
  | 'Korean'
  | 'English'
  | 'Vietnamese'
  | 'Chinese'
  | 'Japanese'
  | 'Russian'
  | 'Mongolian'
  | 'Thai'
  | 'Arabic'
  | 'Indonesian'
  | 'Spanish'
  | 'French'
  | 'German'
  | 'Other';

// ----------------------------------------------------
// 1. FOREIGN PATIENT DATA MODELS
// ----------------------------------------------------
export interface Patient {
  id: string;
  patientCode: string;
  name: string;
  localName?: string;
  birthDate: string;
  gender: 'M' | 'F' | 'Other';
  nationality: string;
  countryOfResidence: string;
  primaryLanguage: LanguageCode;
  
  email: string;
  phone: string;
  whatsApp?: string;
  preferredContactMethod: 'Email' | 'Phone' | 'WhatsApp';
  interpreterRequired: boolean;

  passportNumber: string;

  status: PatientCaseStatus;
  assignedCoordinatorId: string;
  assignedCoordinatorName: string;

  createdAt: string;
  updatedAt: string;
}

export interface PatientMedicalCase {
  id: string;
  patientId: string;
  specialty: string;
  symptomsOriginal: string;
  symptomsOriginalLanguage: LanguageCode;
  symptomsTranslated: string;
  symptomsTranslationStatus: TranslationStatus;
  
  diagnosisStatus: '진단완료' | '의증' | '미진단';
  diagnosis?: string;
  diagnosisTranslated?: string;
  currentTreatment?: string;
  preferredTreatmentPeriod?: string;
  preferredCountry?: string;
  preferredHospitalId?: string;
  notes?: string;

  candidateHospitalIds: string[];
  candidateHospitalNotes?: Record<string, string>;

  status: PatientCaseStatus;
  updatedAt: string;
}

// ----------------------------------------------------
// 2. TRANSLATION DATA MODELS
// ----------------------------------------------------
export interface TranslationRecord {
  id: string;
  patientId: string;
  caseId?: string;
  contentType: 'Symptoms' | 'Diagnosis' | 'Document' | 'Message' | 'Notes';
  contentId?: string;

  originalLanguage: LanguageCode;
  originalText: string;

  targetLanguage: LanguageCode;
  translatedText: string;

  provider: 'Google Cloud Translation Advanced' | 'Internal Translator';
  status: TranslationStatus;

  createdAt: string;
  translatedAt: string;

  reviewedBy?: string;
  reviewedAt?: string;
  reviewComment?: string;

  version: number;
  history?: {
    version: number;
    translatedText: string;
    reviewedBy?: string;
    timestamp: string;
  }[];
}

export interface MedicalGlossaryTerm {
  id: string;
  sourceTerm: string;
  targetTerm: string;
  sourceLanguage: LanguageCode;
  targetLanguage: LanguageCode;
  category: '진료과' | '증상' | '검사/진단' | '약물/처방' | '치료/수술' | '기타';
  status: 'ACTIVE' | 'DRAFT' | 'ARCHIVED';
  updatedAt: string;
}

export interface TranslationUsageStat {
  month: string;
  totalCharacters: number;
  totalRequests: number;
  failedRequests: number;
  languageBreakdown: { language: string; percentage: number; characters: number }[];
  estimatedCostUsd: number;
}

// ----------------------------------------------------
// 3. MEDICAL DOCUMENT DATA MODELS
// ----------------------------------------------------
export interface MedicalDocument {
  id: string;
  patientId: string;
  caseId: string;
  documentType: DocumentCategory;
  fileName: string;
  fileSize: string;
  originalLanguage: LanguageCode;
  translationStatus: TranslationStatus;
  translatedText?: string;
  accessLevel: 'COORDINATOR_ONLY' | 'AUTHORIZED_HOSPITAL' | 'ADMIN_ONLY';
  uploadedBy: string;
  uploadedAt: string;
  signedUrl: string;
}

// ----------------------------------------------------
// 4. CONSENT DATA MODELS
// ----------------------------------------------------
export type ConsentType =
  | 'PRIVACY_POLICY'
  | 'SENSITIVE_DATA'
  | 'HEALTH_DATA'
  | 'MEDICAL_DOCS'
  | 'THIRD_PARTY_PROVISION'
  | 'CROSS_BORDER_TRANSFER'
  | 'SERVICE_OPERATION'
  | 'MARKETING_OPTIONAL';

export interface ConsentRecord {
  id: string;
  patientId: string;
  consentType: ConsentType;
  consentTitle: string;
  consentVersion: string;
  accepted: boolean;
  isRequired: boolean;
  acceptedAt?: string;
  ipAddress?: string;
}

// ----------------------------------------------------
// 5. HOSPITAL & DATASET MODELS
// ----------------------------------------------------
export interface HospitalManager {
  id: string;
  hospitalId: string;
  hospitalName?: string;
  name: string;
  department: string;
  position: string;
  directPhone?: string;
  businessPhone?: string;
  email: string;
  businessEmail?: string;
  country?: string;
  verifiedStatus: 'unverified' | 'pending' | 'verified' | 'rejected';
  verificationDocUrl?: string;
  verificationDocName?: string;
  registeredAt: string;
}

export interface VerificationDocument {
  id: string;
  name: string;
  type: 'certificate' | 'license' | 'business_registration' | 'other';
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  status: 'not_uploaded' | 'uploaded' | 'reviewing' | 'approved' | 'rejected';
}

export interface HospitalVisibilityMap {
  phone: VisibilityLevel;
  email: VisibilityLevel;
  beds: VisibilityLevel;
  managerInfo: VisibilityLevel;
  facilities: VisibilityLevel;
  certifications: VisibilityLevel;
  internationalCare: VisibilityLevel;
  [key: string]: VisibilityLevel;
}

export interface Hospital {
  id: string;
  name: string;
  englishName: string;
  country: string;
  city: string;
  address: string;
  addressDetail?: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
  phone: string;
  email: string;
  website: string;
  foundedYear?: number;
  hospitalType: HospitalType;
  
  specialties: string[];
  beds: number;
  facilities: {
    icu: boolean;
    emergencyRoom: boolean;
    operatingRoom: boolean;
    operatingRoomCount?: number;
    mri: boolean;
    ct: boolean;
    pet: boolean;
    screeningCenter: boolean;
  };
  
  internationalCare: {
    available: boolean;
    internationalMedicalCenter: boolean;
    interpreterService: boolean;
    internationalInsuranceSupport: boolean;
    overseasPatientSupport: boolean;
    supportedLanguages: string[];
  };
  
  certifications: {
    govRegistrationNumber?: string;
    licenseNumber?: string;
    jci: boolean;
    iso: boolean;
    isoDetails?: string;
    otherCertifications: string[];
  };
  
  documents?: VerificationDocument[];

  verificationStatus: VerificationStatus;
  verificationScore: number;
  dataCompleteness: number;
  lastVerifiedAt?: string;
  lastUpdatedAt: string;
  sourceCount: number;
  sourceTiers: ('Tier A' | 'Tier B' | 'Tier C')[];
  
  qualityAudit: {
    websiteVerified: boolean;
    govSourceVerified: boolean;
    phoneVerified: boolean;
    addressVerified: boolean;
    duplicateChecked: boolean;
  };
  
  visibility: HospitalVisibilityMap;
  isClaimed: boolean;
  claimedByManagerId?: string;
}

export interface HospitalChangeField {
  field: string;
  label: string;
  oldValue: any;
  newValue: any;
}

export interface HospitalChangeRequest {
  id: string;
  hospitalId: string;
  hospitalName: string;
  managerId?: string;
  managerName?: string;
  requestedBy?: string;
  field?: string;
  fieldLabel?: string;
  oldValue?: any;
  newValue?: any;
  reason?: string;
  submittedAt?: string;
  requestedAt?: string;
  status:
    | 'pending'
    | 'reviewing'
    | 'approved'
    | 'rejected'
    | 'Approved'
    | 'Review Requested'
    | 'Reviewing'
    | 'Additional Info Required'
    | 'Rejected';
  changes?: HospitalChangeField[];
  proofDocumentName?: string;
  adminNote?: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface HospitalClaimRequest {
  id: string;
  hospitalId: string;
  hospitalName: string;
  managerName: string;
  managerDepartment: string;
  managerPosition: string;
  managerPhone: string;
  managerEmail: string;
  businessEmail?: string;
  city?: string;
  country?: string;
  proofDocumentName: string;
  submittedAt: string;
  status:
    | 'pending'
    | 'reviewing'
    | 'approved'
    | 'rejected'
    | 'Approved'
    | 'Review Requested'
    | 'Reviewing'
    | 'Additional Info Required'
    | 'Rejected';
  adminNote?: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export type AdminAuditLog = AuditLog;

export interface Dataset {
  id: string;
  userId: string;
  title: string;
  description: string;
  hospitalIds: string[];
  createdAt: string;
  updatedAt: string;
}

// ----------------------------------------------------
// 6. BUSINESS MEMBER / AGENCY MODELS
// ----------------------------------------------------
export interface BusinessCompany {
  id: string;
  name: string;
  country: string;
  registrationNumber: string;
  industry:
    | '외국인환자 유치 관련 사업자'
    | '병원'
    | '의료기관'
    | '의료 컨설팅'
    | '의료 데이터 기업'
    | '기타';
  website: string;
  managerName: string;
  managerDepartment: string;
  managerPosition: string;
  managerEmail: string;
  managerPhone: string;
  purposes: string[];
  status: 'DRAFT' | 'REVIEWING' | 'APPROVED' | 'REJECTED' | 'ADDITIONAL_DOCUMENT_REQUIRED';
  verificationDocName?: string;
  coordinators: {
    id: string;
    name: string;
    email: string;
    phone: string;
    languages: LanguageCode[];
    activePatientsCount: number;
  }[];
  subscription?: {
    tier?: string;
    plan?: string;
    status: string;
    quotaMonthly?: number;
    quotaUsed?: number;
    searchesUsedThisMonth?: number;
    monthlySearchLimit?: number;
    apiCallsUsedThisMonth?: number;
    monthlyApiLimit?: number;
    datasetsLimit?: number;
    renewsAt?: string;
    renewDate?: string;
  };
}

// ----------------------------------------------------
// 7. SECURITY & AUDIT LOG MODELS
// ----------------------------------------------------
export type AuditAction =
  | 'PATIENT_VIEW'
  | 'PATIENT_CREATE'
  | 'PATIENT_UPDATE'
  | 'DOCUMENT_VIEW'
  | 'DOCUMENT_DOWNLOAD'
  | 'TRANSLATION_CREATE'
  | 'TRANSLATION_REVIEW'
  | 'CONSENT_VIEW'
  | 'HOSPITAL_VIEW'
  | 'CANDIDATE_HOSPITAL_ADD'
  | 'EXPORT_DATASET'
  | 'APPROVE_CHANGE'
  | 'REJECT_CHANGE'
  | 'APPROVE_CLAIM'
  | 'REJECT_CLAIM'
  | 'APPROVE_REGISTRATION'
  | 'LOGIN';

export interface AuditLog {
  id: string;
  timestamp: string;
  actorId?: string;
  actorName: string;
  adminName?: string;
  actorRole?: UserRole;
  action: AuditAction | string;
  resourceType?: string;
  resourceId?: string;
  targetType?: string;
  targetId?: string;
  targetName?: string;
  details: string;
  ipAddress: string;
}
