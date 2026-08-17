import {
  Patient,
  PatientMedicalCase,
  TranslationRecord,
  MedicalGlossaryTerm,
  MedicalDocument,
  ConsentRecord,
  Hospital,
  BusinessCompany,
  AuditLog,
  TranslationUsageStat,
  HospitalManager,
  HospitalChangeRequest,
  HospitalClaimRequest,
} from '../types';
import {
  INITIAL_PATIENTS,
  INITIAL_MEDICAL_CASES,
  INITIAL_TRANSLATION_RECORDS,
  INITIAL_GLOSSARY,
  INITIAL_DOCUMENTS,
  INITIAL_CONSENTS,
  INITIAL_AGENCIES,
  INITIAL_AUDIT_LOGS,
  INITIAL_TRANSLATION_USAGE,
} from './mockData';
import { INITIAL_HOSPITALS, INITIAL_CHANGE_REQUESTS, INITIAL_CLAIM_REQUESTS, INITIAL_DATASETS } from './mockDataLegacy';

const STORAGE_KEYS = {
  PATIENTS: 'gmd_patients_v2',
  MEDICAL_CASES: 'gmd_cases_v2',
  TRANSLATIONS: 'gmd_translations_v2',
  GLOSSARY: 'gmd_glossary_v2',
  DOCUMENTS: 'gmd_documents_v2',
  CONSENTS: 'gmd_consents_v2',
  HOSPITALS: 'gmd_hospitals_v2',
  AGENCIES: 'gmd_agencies_v2',
  AUDIT_LOGS: 'gmd_audit_logs_v2',
  DATASETS: 'gmd_datasets_v2',
  TRANSLATION_USAGE: 'gmd_translation_usage_v2',
  MANAGERS: 'gmd_managers_v2',
  CHANGE_REQUESTS: 'gmd_change_requests_v2',
  CLAIM_REQUESTS: 'gmd_claim_requests_v2',
};

function getStoredItem<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.error(`Error reading ${key} from storage:`, e);
    return fallback;
  }
}

function setStoredItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error writing ${key} to storage:`, e);
  }
}

export const storage = {
  // Patients
  getPatients: (): Patient[] => getStoredItem(STORAGE_KEYS.PATIENTS, INITIAL_PATIENTS),
  setPatients: (data: Patient[]) => setStoredItem(STORAGE_KEYS.PATIENTS, data),

  // Medical Cases
  getCases: (): PatientMedicalCase[] => getStoredItem(STORAGE_KEYS.MEDICAL_CASES, INITIAL_MEDICAL_CASES),
  setCases: (data: PatientMedicalCase[]) => setStoredItem(STORAGE_KEYS.MEDICAL_CASES, data),

  // Translations
  getTranslations: (): TranslationRecord[] => getStoredItem(STORAGE_KEYS.TRANSLATIONS, INITIAL_TRANSLATION_RECORDS),
  setTranslations: (data: TranslationRecord[]) => setStoredItem(STORAGE_KEYS.TRANSLATIONS, data),

  // Glossary
  getGlossary: (): MedicalGlossaryTerm[] => getStoredItem(STORAGE_KEYS.GLOSSARY, INITIAL_GLOSSARY),
  setGlossary: (data: MedicalGlossaryTerm[]) => setStoredItem(STORAGE_KEYS.GLOSSARY, data),

  // Documents
  getDocuments: (): MedicalDocument[] => getStoredItem(STORAGE_KEYS.DOCUMENTS, INITIAL_DOCUMENTS),
  setDocuments: (data: MedicalDocument[]) => setStoredItem(STORAGE_KEYS.DOCUMENTS, data),

  // Consents
  getConsents: (): ConsentRecord[] => getStoredItem(STORAGE_KEYS.CONSENTS, INITIAL_CONSENTS),
  setConsents: (data: ConsentRecord[]) => setStoredItem(STORAGE_KEYS.CONSENTS, data),

  // Hospitals
  getHospitals: (): Hospital[] => getStoredItem(STORAGE_KEYS.HOSPITALS, INITIAL_HOSPITALS),
  setHospitals: (data: Hospital[]) => setStoredItem(STORAGE_KEYS.HOSPITALS, data),

  // Hospital Managers
  getManagers: (): HospitalManager[] => getStoredItem(STORAGE_KEYS.MANAGERS, []),
  setManagers: (data: HospitalManager[]) => setStoredItem(STORAGE_KEYS.MANAGERS, data),

  // Change Requests
  getChangeRequests: (): HospitalChangeRequest[] => getStoredItem(STORAGE_KEYS.CHANGE_REQUESTS, INITIAL_CHANGE_REQUESTS),
  setChangeRequests: (data: HospitalChangeRequest[]) => setStoredItem(STORAGE_KEYS.CHANGE_REQUESTS, data),

  // Claim Requests
  getClaimRequests: (): HospitalClaimRequest[] => getStoredItem(STORAGE_KEYS.CLAIM_REQUESTS, INITIAL_CLAIM_REQUESTS),
  setClaimRequests: (data: HospitalClaimRequest[]) => setStoredItem(STORAGE_KEYS.CLAIM_REQUESTS, data),

  // Agencies & Companies
  getAgencies: (): BusinessCompany[] => getStoredItem(STORAGE_KEYS.AGENCIES, INITIAL_AGENCIES),
  setAgencies: (data: BusinessCompany[]) => setStoredItem(STORAGE_KEYS.AGENCIES, data),

  // Audit Logs
  getAuditLogs: (): AuditLog[] => getStoredItem(STORAGE_KEYS.AUDIT_LOGS, INITIAL_AUDIT_LOGS),
  setAuditLogs: (data: AuditLog[]) => setStoredItem(STORAGE_KEYS.AUDIT_LOGS, data),

  // Datasets
  getDatasets: () => getStoredItem(STORAGE_KEYS.DATASETS, INITIAL_DATASETS),
  setDatasets: (data: any[]) => setStoredItem(STORAGE_KEYS.DATASETS, data),

  // Translation Usage
  getTranslationUsage: (): TranslationUsageStat => getStoredItem(STORAGE_KEYS.TRANSLATION_USAGE, INITIAL_TRANSLATION_USAGE),
  setTranslationUsage: (data: TranslationUsageStat) => setStoredItem(STORAGE_KEYS.TRANSLATION_USAGE, data),

  resetAllToInitial: () => {
    localStorage.clear();
    setStoredItem(STORAGE_KEYS.PATIENTS, INITIAL_PATIENTS);
    setStoredItem(STORAGE_KEYS.MEDICAL_CASES, INITIAL_MEDICAL_CASES);
    setStoredItem(STORAGE_KEYS.TRANSLATIONS, INITIAL_TRANSLATION_RECORDS);
    setStoredItem(STORAGE_KEYS.GLOSSARY, INITIAL_GLOSSARY);
    setStoredItem(STORAGE_KEYS.DOCUMENTS, INITIAL_DOCUMENTS);
    setStoredItem(STORAGE_KEYS.CONSENTS, INITIAL_CONSENTS);
    setStoredItem(STORAGE_KEYS.HOSPITALS, INITIAL_HOSPITALS);
    setStoredItem(STORAGE_KEYS.AGENCIES, INITIAL_AGENCIES);
    setStoredItem(STORAGE_KEYS.AUDIT_LOGS, INITIAL_AUDIT_LOGS);
    setStoredItem(STORAGE_KEYS.DATASETS, INITIAL_DATASETS);
    setStoredItem(STORAGE_KEYS.TRANSLATION_USAGE, INITIAL_TRANSLATION_USAGE);
  }
};
