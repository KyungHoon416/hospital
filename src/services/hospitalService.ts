import {
  Hospital,
  HospitalManager,
  HospitalChangeRequest,
  HospitalClaimRequest,
  Dataset,
  AuditLog,
  VerificationStatus,
  HospitalType,
} from '../types';
import { storage } from './storage';

export interface HospitalFilterParams {
  query?: string;
  country?: string;
  city?: string;
  specialty?: string;
  hospitalType?: HospitalType | 'all';
  minBeds?: number;
  maxBeds?: number;
  hasIcu?: boolean;
  hasEmergencyRoom?: boolean;
  hasInternationalCare?: boolean;
  hasJci?: boolean;
  hasIso?: boolean;
  minScore?: number;
  onlyVerified?: boolean;
  sortBy?: 'score' | 'name' | 'beds' | 'updated';
  sortOrder?: 'asc' | 'desc';
}

export const hospitalService = {
  // Query & Search Hospitals
  getHospitals: (params: HospitalFilterParams = {}): Hospital[] => {
    let list = storage.getHospitals();

    // Text Search (Name, English Name, City, Address)
    if (params.query && params.query.trim()) {
      const q = params.query.toLowerCase().trim();
      list = list.filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          h.englishName.toLowerCase().includes(q) ||
          h.city.toLowerCase().includes(q) ||
          h.address.toLowerCase().includes(q) ||
          h.specialties.some((s) => s.toLowerCase().includes(q))
      );
    }

    // Country Filter
    if (params.country && params.country !== 'all') {
      list = list.filter((h) => h.country === params.country);
    }

    // City Filter
    if (params.city && params.city !== 'all') {
      list = list.filter((h) => h.city === params.city);
    }

    // Specialty Filter
    if (params.specialty && params.specialty !== 'all') {
      list = list.filter((h) =>
        h.specialties.some((s) => s.toLowerCase() === params.specialty?.toLowerCase())
      );
    }

    // Hospital Type
    if (params.hospitalType && params.hospitalType !== 'all') {
      list = list.filter((h) => h.hospitalType === params.hospitalType);
    }

    // Min Beds
    if (params.minBeds !== undefined && params.minBeds > 0) {
      list = list.filter((h) => h.beds >= params.minBeds!);
    }

    // Facilities
    if (params.hasIcu) {
      list = list.filter((h) => h.facilities.icu);
    }
    if (params.hasEmergencyRoom) {
      list = list.filter((h) => h.facilities.emergencyRoom);
    }
    if (params.hasInternationalCare) {
      list = list.filter((h) => h.internationalCare.available);
    }

    // Certifications
    if (params.hasJci) {
      list = list.filter((h) => h.certifications.jci);
    }
    if (params.hasIso) {
      list = list.filter((h) => h.certifications.iso);
    }

    // Min Verification Score
    if (params.minScore !== undefined && params.minScore > 0) {
      list = list.filter((h) => h.verificationScore >= params.minScore!);
    }

    // Verified Only
    if (params.onlyVerified) {
      list = list.filter((h) => h.verificationStatus === 'verified');
    }

    // Sorting
    const order = params.sortOrder === 'asc' ? 1 : -1;
    const sortBy = params.sortBy || 'score';

    list.sort((a, b) => {
      if (sortBy === 'score') return (a.verificationScore - b.verificationScore) * order;
      if (sortBy === 'beds') return (a.beds - b.beds) * order;
      if (sortBy === 'name') return a.name.localeCompare(b.name) * order;
      if (sortBy === 'updated') return a.lastUpdatedAt.localeCompare(b.lastUpdatedAt) * order;
      return 0;
    });

    return list;
  },

  getHospitalById: (id: string): Hospital | undefined => {
    const list = storage.getHospitals();
    return list.find((h) => h.id === id);
  },

  getManagerByHospitalId: (hospitalId: string): HospitalManager | undefined => {
    const managers = storage.getManagers();
    return managers.find((m) => m.hospitalId === hospitalId);
  },

  // Create Hospital Registration
  createHospital: (
    hospitalData: Partial<Hospital>,
    managerData: Partial<HospitalManager>
  ): { hospital: Hospital; manager: HospitalManager } => {
    const hospitals = storage.getHospitals();
    const newHospitalId = `HSP-${String(hospitals.length + 1).padStart(4, '0')}`;

    const newHospital: Hospital = {
      id: newHospitalId,
      name: hospitalData.name || '',
      englishName: hospitalData.englishName || '',
      country: hospitalData.country || '대한민국',
      city: hospitalData.city || '',
      address: hospitalData.address || '',
      phone: hospitalData.phone || '',
      email: hospitalData.email || '',
      website: hospitalData.website || '',
      hospitalType: hospitalData.hospitalType || '종합병원',
      specialties: hospitalData.specialties || [],
      beds: hospitalData.beds || 0,
      facilities: hospitalData.facilities || {
        icu: false,
        emergencyRoom: false,
        operatingRoom: false,
        mri: false,
        ct: false,
        pet: false,
        screeningCenter: false,
      },
      internationalCare: hospitalData.internationalCare || {
        available: false,
        internationalMedicalCenter: false,
        interpreterService: false,
        internationalInsuranceSupport: false,
        overseasPatientSupport: false,
        supportedLanguages: ['Korean'],
      },
      certifications: hospitalData.certifications || {
        jci: false,
        iso: false,
        otherCertifications: [],
      },
      documents: hospitalData.documents || [],
      verificationStatus: 'review_requested',
      verificationScore: 70,
      dataCompleteness: 85,
      lastUpdatedAt: new Date().toISOString().split('T')[0],
      sourceCount: 1,
      sourceTiers: ['Tier A'],
      qualityAudit: {
        websiteVerified: true,
        govSourceVerified: false,
        phoneVerified: false,
        addressVerified: true,
        duplicateChecked: true,
      },
      visibility: hospitalData.visibility || {
        phone: 'PUBLIC',
        email: 'BUSINESS_ONLY',
        beds: 'PUBLIC',
        managerInfo: 'PRIVATE',
        facilities: 'PUBLIC',
        certifications: 'PUBLIC',
        internationalCare: 'PUBLIC',
      },
      isClaimed: true,
    };

    const newManager: HospitalManager = {
      id: `MGR-${Date.now()}`,
      hospitalId: newHospitalId,
      name: managerData.name || '',
      department: managerData.department || '',
      position: managerData.position || '',
      email: managerData.email || managerData.businessEmail || '',
      directPhone: managerData.directPhone || managerData.businessPhone || '',
      verifiedStatus: 'pending',
      verificationDocUrl: managerData.verificationDocUrl,
      verificationDocName: managerData.verificationDocName,
      registeredAt: new Date().toISOString().split('T')[0],
    };

    storage.setHospitals([newHospital, ...hospitals]);
    const managers = storage.getManagers();
    storage.setManagers([newManager, ...managers]);

    return { hospital: newHospital, manager: newManager };
  },

  createHospitalRegistration: (
    hospitalData: Partial<Hospital>,
    managerData: Partial<HospitalManager>
  ) => {
    return hospitalService.createHospital(hospitalData, managerData);
  },

  // Submit Profile Change Request
  submitChangeRequest: (
    arg1: any,
    arg2?: any,
    arg3?: any,
    arg4?: any,
    arg5?: any,
    arg6?: any,
    arg7?: any,
    arg8?: any,
    arg9?: any
  ): HospitalChangeRequest => {
    const requests = storage.getChangeRequests();
    let newRequest: HospitalChangeRequest;

    if (typeof arg1 === 'object' && !arg2) {
      newRequest = {
        id: `CHG-${Date.now()}`,
        hospitalId: arg1.hospitalId,
        hospitalName: arg1.hospitalName,
        managerId: arg1.managerId || 'MGR-0001',
        managerName: arg1.managerName || '병원 담당자',
        field: arg1.field,
        fieldLabel: arg1.fieldLabel || arg1.field,
        oldValue: arg1.oldValue,
        newValue: arg1.newValue,
        reason: arg1.reason || '',
        status: 'pending',
        submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        requestedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        changes: [{ field: arg1.field, label: arg1.fieldLabel || arg1.field, oldValue: arg1.oldValue, newValue: arg1.newValue }],
      };
    } else {
      newRequest = {
        id: `CHG-${Date.now()}`,
        hospitalId: arg1,
        hospitalName: arg2,
        managerId: arg3,
        managerName: arg4,
        field: arg5,
        fieldLabel: arg6,
        oldValue: arg7,
        newValue: arg8,
        reason: arg9 || '',
        status: 'pending',
        submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        requestedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        changes: [{ field: arg5, label: arg6, oldValue: arg7, newValue: arg8 }],
      };
    }

    storage.setChangeRequests([newRequest, ...requests]);
    return newRequest;
  },

  // Submit Claim Request
  submitClaimRequest: (claimData: any): HospitalClaimRequest => {
    const claims = storage.getClaimRequests();
    const newClaim: HospitalClaimRequest = {
      id: `CLM-${Date.now()}`,
      ...claimData,
      status: 'pending',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };

    storage.setClaimRequests([newClaim, ...claims]);
    return newClaim;
  },

  submitClaim: (claimData: any) => {
    return hospitalService.submitClaimRequest(claimData);
  },

  // Admin Reviews
  approveChangeRequest: (requestId: string, adminName: string = '박서준 수석 심사관'): { success: boolean; error?: string } => {
    const requests = storage.getChangeRequests();
    const target = requests.find((r) => r.id === requestId);
    if (!target) return { success: false, error: '요청을 찾을 수 없습니다.' };

    target.status = 'approved';
    target.reviewedAt = new Date().toISOString().split('T')[0];
    target.reviewedBy = adminName;

    // Apply change to hospital
    const hospitals = storage.getHospitals();
    const hospital = hospitals.find((h) => h.id === target.hospitalId);
    if (hospital && target.field) {
      (hospital as any)[target.field] = target.newValue;
      hospital.lastUpdatedAt = new Date().toISOString().split('T')[0];
      storage.setHospitals([...hospitals]);
    }

    storage.setChangeRequests([...requests]);

    const auditLogs = storage.getAuditLogs();
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorId: 'ADMIN-001',
      actorName: adminName,
      actorRole: 'admin',
      action: 'APPROVE_CHANGE',
      resourceType: 'Hospital',
      resourceId: target.hospitalId,
      targetType: 'ChangeRequest',
      targetId: requestId,
      targetName: target.hospitalName,
      details: `[변경 승인] ${target.hospitalName} (${target.fieldLabel || target.field}) 수정 승인 및 반영`,
      ipAddress: '127.0.0.1 (Enterprise VPN)',
    };
    storage.setAuditLogs([newLog, ...auditLogs]);

    return { success: true };
  },

  rejectChangeRequest: (requestId: string, adminName: string = '박서준 수석 심사관', adminNote: string = '증빙 불충분'): { success: boolean; error?: string } => {
    const requests = storage.getChangeRequests();
    const target = requests.find((r) => r.id === requestId);
    if (!target) return { success: false, error: '요청을 찾을 수 없습니다.' };

    target.status = 'rejected';
    target.adminNote = adminNote;
    target.reviewedAt = new Date().toISOString().split('T')[0];
    target.reviewedBy = adminName;

    storage.setChangeRequests([...requests]);

    const auditLogs = storage.getAuditLogs();
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorId: 'ADMIN-001',
      actorName: adminName,
      actorRole: 'admin',
      action: 'REJECT_CHANGE',
      resourceType: 'Hospital',
      resourceId: target.hospitalId,
      targetType: 'ChangeRequest',
      targetId: requestId,
      targetName: target.hospitalName,
      details: `[변경 반려] ${target.hospitalName} 수정 요청 반려 (사유: ${adminNote})`,
      ipAddress: '127.0.0.1 (Enterprise VPN)',
    };
    storage.setAuditLogs([newLog, ...auditLogs]);

    return { success: true };
  },

  approveClaimRequest: (claimId: string, adminName: string = '박서준 수석 심사관', adminNote?: string): { success: boolean; error?: string } => {
    const claims = storage.getClaimRequests();
    const claim = claims.find((c) => c.id === claimId);
    if (!claim) return { success: false, error: '신청을 찾을 수 없습니다.' };

    claim.status = 'approved';
    claim.reviewedAt = new Date().toISOString().split('T')[0];
    claim.adminNote = adminNote || '담당자 재직 증빙 확인 완료';
    claim.reviewedBy = adminName;

    const hospitals = storage.getHospitals();
    const hospital = hospitals.find((h) => h.id === claim.hospitalId);
    if (hospital) {
      hospital.isClaimed = true;
      hospital.verificationStatus = 'verified';
      hospital.verificationScore = Math.max(hospital.verificationScore, 90);
      hospital.lastVerifiedAt = new Date().toISOString().split('T')[0];
      storage.setHospitals([...hospitals]);
    }

    storage.setClaimRequests([...claims]);

    const auditLogs = storage.getAuditLogs();
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorId: 'ADMIN-001',
      actorName: adminName,
      actorRole: 'admin',
      action: 'APPROVE_CLAIM',
      resourceType: 'Hospital',
      resourceId: claim.hospitalId,
      targetType: 'Claim',
      targetId: claimId,
      targetName: claim.hospitalName,
      details: `[소유권 승인] ${claim.hospitalName} 소유권 인증 승인 (신청자: ${claim.managerName})`,
      ipAddress: '127.0.0.1 (Enterprise VPN)',
    };
    storage.setAuditLogs([newLog, ...auditLogs]);

    return { success: true };
  },

  rejectClaimRequest: (claimId: string, adminName: string = '박서준 수석 심사관', adminNote: string = '증빙 서류 식별 불가'): { success: boolean; error?: string } => {
    const claims = storage.getClaimRequests();
    const claim = claims.find((c) => c.id === claimId);
    if (!claim) return { success: false, error: '신청을 찾을 수 없습니다.' };

    claim.status = 'rejected';
    claim.reviewedAt = new Date().toISOString().split('T')[0];
    claim.adminNote = adminNote;
    claim.reviewedBy = adminName;

    storage.setClaimRequests([...claims]);

    const auditLogs = storage.getAuditLogs();
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorId: 'ADMIN-001',
      actorName: adminName,
      actorRole: 'admin',
      action: 'REJECT_CLAIM',
      resourceType: 'Hospital',
      resourceId: claim.hospitalId,
      targetType: 'Claim',
      targetId: claimId,
      targetName: claim.hospitalName,
      details: `[소유권 반려] ${claim.hospitalName} 소유권 인증 반려 (사유: ${adminNote})`,
      ipAddress: '127.0.0.1 (Enterprise VPN)',
    };
    storage.setAuditLogs([newLog, ...auditLogs]);

    return { success: true };
  },

  approveHospitalRegistration: (hospitalId: string, adminName: string = '박서준 수석 심사관'): { success: boolean; error?: string } => {
    const hospitals = storage.getHospitals();
    const hospital = hospitals.find((h) => h.id === hospitalId);
    if (!hospital) return { success: false, error: '병원을 찾을 수 없습니다.' };

    hospital.verificationStatus = 'verified';
    hospital.verificationScore = 95;
    hospital.lastVerifiedAt = new Date().toISOString().split('T')[0];
    hospital.qualityAudit.govSourceVerified = true;

    storage.setHospitals([...hospitals]);

    const auditLogs = storage.getAuditLogs();
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorId: 'ADMIN-001',
      actorName: adminName,
      actorRole: 'admin',
      action: 'APPROVE_REGISTRATION',
      resourceType: 'Hospital',
      resourceId: hospitalId,
      targetType: 'Hospital',
      targetId: hospitalId,
      targetName: hospital.name,
      details: `[신규 등록 승인] ${hospital.name} 프로필 심사 승인 및 공공 DB 반영`,
      ipAddress: '127.0.0.1 (Enterprise VPN)',
    };
    storage.setAuditLogs([newLog, ...auditLogs]);

    return { success: true };
  },

  // Datasets
  getDatasets: (userId: string = 'AGY-001'): Dataset[] => {
    const datasets = storage.getDatasets();
    return datasets.filter((d: Dataset) => d.userId === userId);
  },

  createDataset: (arg1: any, arg2?: any, arg3?: any, arg4?: any): Dataset => {
    const datasets = storage.getDatasets();
    let newDs: Dataset;

    if (typeof arg1 === 'object') {
      newDs = {
        id: `DS-${Date.now()}`,
        userId: 'AGY-001',
        title: arg1.title || '맞춤형 병원 데이터셋',
        description: arg1.description || '',
        hospitalIds: arg1.hospitalIds || [],
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
      };
    } else if (typeof arg2 === 'object') {
      newDs = {
        id: `DS-${Date.now()}`,
        userId: arg1 || 'AGY-001',
        title: arg2.title || '맞춤형 병원 데이터셋',
        description: arg2.description || '',
        hospitalIds: arg2.hospitalIds || [],
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
      };
    } else {
      newDs = {
        id: `DS-${Date.now()}`,
        userId: arg1 || 'AGY-001',
        title: arg2 || '맞춤형 병원 데이터셋',
        description: arg3 || '',
        hospitalIds: arg4 || [],
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
      };
    }

    storage.setDatasets([newDs, ...datasets]);
    return newDs;
  },

  removeHospitalFromDataset: (datasetId: string, hospitalId: string): boolean => {
    const datasets = storage.getDatasets();
    const ds = datasets.find((d: Dataset) => d.id === datasetId);
    if (!ds) return false;
    ds.hospitalIds = ds.hospitalIds.filter((id) => id !== hospitalId);
    ds.updatedAt = new Date().toISOString().split('T')[0];
    storage.setDatasets([...datasets]);
    return true;
  },

  exportHospitalsToCSV: (hospitals: any, title?: string): string => {
    const headers = [
      'Hospital ID',
      'Name',
      'English Name',
      'Country',
      'City',
      'Hospital Type',
      'Beds',
      'Specialties',
      'Verification Score',
      'Last Verified Date',
    ];

    const list: Hospital[] = Array.isArray(hospitals) ? hospitals : [];

    const rows = list.map((h) => [
      h.id,
      `"${h.name}"`,
      `"${h.englishName}"`,
      h.country,
      h.city,
      h.hospitalType,
      h.beds,
      `"${(h.specialties || []).join(', ')}"`,
      h.verificationScore,
      h.lastVerifiedAt || '',
    ]);

    return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  },

  exportDatasetToCsv: (datasetId: string): string => {
    const datasets = storage.getDatasets();
    const ds = datasets.find((d: Dataset) => d.id === datasetId);
    if (!ds) return '';
    const hospitals = storage.getHospitals().filter((h) => ds.hospitalIds.includes(h.id));
    return hospitalService.exportHospitalsToCSV(hospitals);
  },
};
