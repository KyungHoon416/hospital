import {
  Patient,
  PatientMedicalCase,
  PatientCaseStatus,
  MedicalDocument,
  ConsentRecord,
  LanguageCode,
  TranslationStatus,
} from '../types';
import { storage } from './storage';
import { translationService } from './translationService';
import { auditService } from './auditService';

export interface PatientFilterParams {
  query?: string;
  country?: string;
  language?: string;
  specialty?: string;
  coordinator?: string;
  status?: string;
  translationStatus?: string;
  startDate?: string;
  endDate?: string;
}

export const patientService = {
  // Query & Filter Patients
  getPatients: (params: PatientFilterParams = {}): Patient[] => {
    let list = storage.getPatients();
    const cases = storage.getCases();

    if (params.query && params.query.trim()) {
      const q = params.query.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.localName && p.localName.toLowerCase().includes(q)) ||
          p.patientCode.toLowerCase().includes(q) ||
          p.nationality.toLowerCase().includes(q) ||
          p.email.toLowerCase().includes(q)
      );
    }

    if (params.country && params.country !== 'all') {
      list = list.filter((p) => p.countryOfResidence.includes(params.country!) || p.nationality.includes(params.country!));
    }

    if (params.language && params.language !== 'all') {
      list = list.filter((p) => p.primaryLanguage === params.language);
    }

    if (params.coordinator && params.coordinator !== 'all') {
      list = list.filter((p) => p.assignedCoordinatorName.includes(params.coordinator!));
    }

    if (params.status && params.status !== 'all') {
      list = list.filter((p) => p.status === params.status);
    }

    if (params.specialty && params.specialty !== 'all') {
      list = list.filter((p) => {
        const medicalCase = cases.find((c) => c.patientId === p.id);
        return medicalCase && medicalCase.specialty.includes(params.specialty!);
      });
    }

    // Sort by recent first
    return list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  },

  getPatientById: (id: string): Patient | undefined => {
    const list = storage.getPatients();
    return list.find((p) => p.id === id || p.patientCode === id);
  },

  getMedicalCaseByPatientId: (patientId: string): PatientMedicalCase | undefined => {
    const list = storage.getCases();
    return list.find((c) => c.patientId === patientId);
  },

  // Create Patient through 7-step wizard
  createPatient: async (
    patientData: Partial<Patient>,
    caseData: Partial<PatientMedicalCase>,
    consentsData: { type: string; title: string; accepted: boolean; isRequired: boolean }[] = []
  ): Promise<{ patient: Patient; medicalCase: PatientMedicalCase }> => {
    const patients = storage.getPatients();
    const cases = storage.getCases();
    const allConsents = storage.getConsents();

    const newIndex = patients.length + 1;
    const newId = `PAT-${String(newIndex).padStart(4, '0')}`;
    const newPatientCode = `FP-2026-${String(newIndex + 127).padStart(6, '0')}`;

    const newPatient: Patient = {
      id: newId,
      patientCode: newPatientCode,
      name: patientData.name || 'New Patient',
      localName: patientData.localName || '',
      birthDate: patientData.birthDate || '1990-01-01',
      gender: patientData.gender || 'M',
      nationality: patientData.nationality || '베트남 (Vietnam)',
      countryOfResidence: patientData.countryOfResidence || '베트남 (Vietnam)',
      primaryLanguage: patientData.primaryLanguage || 'Vietnamese',
      email: patientData.email || '',
      phone: patientData.phone || '',
      whatsApp: patientData.whatsApp || '',
      preferredContactMethod: patientData.preferredContactMethod || 'Email',
      interpreterRequired: patientData.interpreterRequired !== undefined ? patientData.interpreterRequired : true,
      passportNumber: patientData.passportNumber || 'M0000000',
      status: 'REVIEWING',
      assignedCoordinatorId: patientData.assignedCoordinatorId || 'COORD-01',
      assignedCoordinatorName: patientData.assignedCoordinatorName || '이지은 수석 코디네이터 (베트남어/영어)',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };

    // Auto translate symptoms if provided
    let translatedSymptoms = caseData.symptomsTranslated || '';
    if (caseData.symptomsOriginal && !translatedSymptoms) {
      const translation = await translationService.translateText({
        patientId: newId,
        contentType: 'Symptoms',
        text: caseData.symptomsOriginal,
        sourceLang: newPatient.primaryLanguage,
        targetLang: 'Korean',
      });
      translatedSymptoms = translation.translatedText;
    }

    const newCase: PatientMedicalCase = {
      id: `CASE-${String(cases.length + 1).padStart(4, '0')}`,
      patientId: newId,
      specialty: caseData.specialty || 'Internal Medicine (내과)',
      symptomsOriginal: caseData.symptomsOriginal || '',
      symptomsOriginalLanguage: newPatient.primaryLanguage,
      symptomsTranslated: translatedSymptoms,
      symptomsTranslationStatus: 'REVIEW_REQUIRED',
      diagnosisStatus: caseData.diagnosisStatus || '의증',
      diagnosis: caseData.diagnosis || '',
      diagnosisTranslated: caseData.diagnosisTranslated || '',
      currentTreatment: caseData.currentTreatment || '',
      preferredTreatmentPeriod: caseData.preferredTreatmentPeriod || '',
      preferredCountry: caseData.preferredCountry || '대한민국 (Korea)',
      preferredHospitalId: caseData.preferredHospitalId,
      notes: caseData.notes || '',
      candidateHospitalIds: caseData.candidateHospitalIds || [],
      candidateHospitalNotes: caseData.candidateHospitalNotes || {},
      status: 'REVIEWING',
      updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };

    // Add Consents
    const createdConsents: ConsentRecord[] = consentsData.map((c, idx) => ({
      id: `CS-${Date.now()}-${idx}`,
      patientId: newId,
      consentType: c.type as any,
      consentTitle: c.title,
      consentVersion: 'v2026.1',
      accepted: c.accepted,
      isRequired: c.isRequired,
      acceptedAt: c.accepted ? new Date().toISOString().replace('T', ' ').substring(0, 19) : undefined,
      ipAddress: '113.161.72.10',
    }));

    storage.setPatients([newPatient, ...patients]);
    storage.setCases([newCase, ...cases]);
    storage.setConsents([...createdConsents, ...allConsents]);

    // Audit log
    auditService.log({
      action: 'PATIENT_CREATE',
      resourceType: 'Patient',
      resourceId: newId,
      details: `신규 해외환자 등록 (Code: ${newPatientCode}, 국적: ${newPatient.nationality})`,
    });

    return { patient: newPatient, medicalCase: newCase };
  },

  // Update Status
  updatePatientStatus: (patientId: string, status: PatientCaseStatus): boolean => {
    const patients = storage.getPatients();
    const target = patients.find((p) => p.id === patientId);
    if (!target) return false;

    target.status = status;
    target.updatedAt = new Date().toISOString().replace('T', ' ').substring(0, 16);
    storage.setPatients([...patients]);

    const cases = storage.getCases();
    const caseTarget = cases.find((c) => c.patientId === patientId);
    if (caseTarget) {
      caseTarget.status = status;
      caseTarget.updatedAt = new Date().toISOString().replace('T', ' ').substring(0, 16);
      storage.setCases([...cases]);
    }

    auditService.log({
      action: 'PATIENT_UPDATE',
      resourceType: 'Patient',
      resourceId: patientId,
      details: `환자 케이스 진행상태 변경 (${status})`,
    });

    return true;
  },

  // Candidate Hospital Workspace Operations
  addCandidateHospital: (patientId: string, hospitalId: string, note?: string): boolean => {
    const cases = storage.getCases();
    const target = cases.find((c) => c.patientId === patientId);
    if (!target) return false;

    if (!target.candidateHospitalIds.includes(hospitalId)) {
      target.candidateHospitalIds.push(hospitalId);
    }
    if (note && target.candidateHospitalNotes) {
      target.candidateHospitalNotes[hospitalId] = note;
    }
    target.updatedAt = new Date().toISOString().replace('T', ' ').substring(0, 16);
    storage.setCases([...cases]);

    auditService.log({
      action: 'CANDIDATE_HOSPITAL_ADD',
      resourceType: 'Hospital',
      resourceId: hospitalId,
      details: `환자 (${patientId}) 케이스에 후보 의료기관 (${hospitalId}) 등록`,
    });

    return true;
  },

  removeCandidateHospital: (patientId: string, hospitalId: string): boolean => {
    const cases = storage.getCases();
    const target = cases.find((c) => c.patientId === patientId);
    if (!target) return false;

    target.candidateHospitalIds = target.candidateHospitalIds.filter((id) => id !== hospitalId);
    target.updatedAt = new Date().toISOString().replace('T', ' ').substring(0, 16);
    storage.setCases([...cases]);
    return true;
  },

  updateCandidateNote: (patientId: string, hospitalId: string, note: string): boolean => {
    const cases = storage.getCases();
    const target = cases.find((c) => c.patientId === patientId);
    if (!target) return false;

    if (!target.candidateHospitalNotes) target.candidateHospitalNotes = {};
    target.candidateHospitalNotes[hospitalId] = note;
    target.updatedAt = new Date().toISOString().replace('T', ' ').substring(0, 16);
    storage.setCases([...cases]);
    return true;
  },

  // Documents
  getPatientDocuments: (patientId: string): MedicalDocument[] => {
    const docs = storage.getDocuments();
    return docs.filter((d) => d.patientId === patientId);
  },

  addDocument: (docData: Omit<MedicalDocument, 'id' | 'uploadedAt' | 'signedUrl'>): MedicalDocument => {
    const docs = storage.getDocuments();
    const newDoc: MedicalDocument = {
      id: `DOC-PAT-${String(docs.length + 1).padStart(3, '0')}`,
      ...docData,
      uploadedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      signedUrl: `https://storage.googleapis.com/secure-vault/patients/${docData.patientId}/${Date.now()}.pdf?sig=valid_token`,
    };

    storage.setDocuments([newDoc, ...docs]);

    auditService.log({
      action: 'DOCUMENT_VIEW',
      resourceType: 'MedicalDocument',
      resourceId: newDoc.id,
      details: `의료자료 신규 업로드 (${newDoc.documentType}: ${newDoc.fileName})`,
    });

    return newDoc;
  },

  // Consents
  getPatientConsents: (patientId: string): ConsentRecord[] => {
    const consents = storage.getConsents();
    return consents.filter((c) => c.patientId === patientId);
  },

  updateConsent: (consentId: string, accepted: boolean): boolean => {
    const consents = storage.getConsents();
    const target = consents.find((c) => c.id === consentId);
    if (!target) return false;

    target.accepted = accepted;
    target.acceptedAt = accepted ? new Date().toISOString().replace('T', ' ').substring(0, 19) : undefined;
    storage.setConsents([...consents]);
    return true;
  }
};
