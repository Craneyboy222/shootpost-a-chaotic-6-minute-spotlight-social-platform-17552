import { exec } from 'child_process';
import logger from './logger';

export const backupDatabase = () => {
  const backupCommand = 'mongodump --uri="' + process.env.MONGODB_URI + '" --archive=backup.gzip --gzip';
  exec(backupCommand, (error, stdout, stderr) => {
    if (error) {
      logger.error('Backup error:', error);
      return;
    }
    if (stderr) {
      logger.error('Backup stderr:', stderr);
      return;
    }
    logger.info('Backup stdout:', stdout);
  });
};