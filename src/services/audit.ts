import { AuditLog } from '../models/AuditLog';

export const logSecurityEvent = async (userId: string, action: string, details: string) => {
  const log = new AuditLog({ userId, action, details, timestamp: new Date() });
  await log.save();
};