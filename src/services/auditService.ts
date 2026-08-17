import { AuditLog, AuditAction, UserRole } from '../types';
import { storage } from './storage';

export const auditService = {
  getLogs: (): AuditLog[] => {
    return storage.getAuditLogs();
  },

  log: (params: {
    action: AuditAction;
    resourceType: AuditLog['resourceType'];
    resourceId: string;
    details: string;
    actorId?: string;
    actorName?: string;
    actorRole?: UserRole;
    ipAddress?: string;
  }): AuditLog => {
    const logs = storage.getAuditLogs();
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorId: params.actorId || 'COORD-01',
      actorName: params.actorName || '이지은 (GMCA 수석 코디네이터)',
      actorRole: params.actorRole || 'agency_member',
      action: params.action,
      resourceType: params.resourceType,
      resourceId: params.resourceId,
      details: params.details,
      ipAddress: params.ipAddress || '211.204.18.90',
    };

    storage.setAuditLogs([newLog, ...logs]);
    return newLog;
  },
};
