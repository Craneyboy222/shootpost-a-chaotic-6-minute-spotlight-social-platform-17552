import { ObjectId } from 'mongodb';
import BaseRepository from './BaseRepository';

class AuditLogRepository extends BaseRepository {
  constructor(db) {
    super(db, 'auditLogs');
  }

  // Additional methods specific to audit log management can be added here
}

export default AuditLogRepository;