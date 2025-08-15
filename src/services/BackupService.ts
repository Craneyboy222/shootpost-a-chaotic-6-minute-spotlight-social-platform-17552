import schedule from 'node-schedule';
import { exec } from 'child_process';

/**
 * Backup service to handle automatic database backups.
 */
export class BackupService {
  /**
   * Schedule automatic backups.
   */
  public static scheduleBackups() {
    schedule.scheduleJob('0 0 * * *', () => {
      exec('mongodump --uri mongodb+srv://<username>:<password>@cluster0.mongodb.net/myDatabase --out /backups/myDatabase', (error, stdout, stderr) => {
        if (error) {
          console.error('Error during backup:', error);
        } else {
          console.log('Backup completed:', stdout);
        }
      });
    });
  }
}