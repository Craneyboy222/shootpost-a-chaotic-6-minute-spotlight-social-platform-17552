import { seedDatabase } from '../utils/seeding';
import logger from '../utils/logger';

(async () => {
  try {
    await seedDatabase();
    logger.info('Database seeding completed successfully');
  } catch (error) {
    logger.error('Database seeding error:', error);
  }
})();