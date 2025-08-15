import MigrationService from '../services/MigrationService';
import DatabaseService from './database';

(async () => {
  try {
    const db = DatabaseService.getDb();
    const migrationService = new MigrationService(db);
    await migrationService.migrate();
  } catch (error) {
    console.error('Error running migrations:', error);
  }
})();