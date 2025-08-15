/* Backup configuration */
export const BACKUP_INTERVAL_HOURS = 24;
export const BACKUP_RETENTION_DAYS = 30;
export const BACKUP_DIRECTORY = '/var/backups/enterprise_app';
export const ENABLE_AUTOMATIC_BACKUP = true;

export const backupConfig = {
  interval: BACKUP_INTERVAL_HOURS,
  retention: BACKUP_RETENTION_DAYS,
  directory: BACKUP_DIRECTORY,
  automatic: ENABLE_AUTOMATIC_BACKUP,
};