import DatabaseService from '../services/DatabaseService';

// Example URI and database name
const uri = 'mongodb://localhost:27017';
const dbName = 'enterpriseApp';

(async () => {
  try {
    await DatabaseService.connect(uri, dbName);
  } catch (error) {
    console.error('Error initializing database:', error);
  }
})();

export default DatabaseService;