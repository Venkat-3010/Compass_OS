import sequelize from '../config/database';
import { setupAssociations } from '../models';

async function syncDb() {
  try {
    console.log('Verifying database connection...');
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    console.log('Setting up model associations...');
    setupAssociations();

    const force = process.argv.includes('--force');
    console.log(`Synchronizing database tables (force: ${force})...`);
    await sequelize.sync({ force });
    
    console.log('Database synchronization completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error synchronizing database:', error);
    process.exit(1);
  }
}

syncDb();
