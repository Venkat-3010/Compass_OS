import sequelize from '../config/database';
import { setupAssociations } from '../models';

async function verifyDb() {
  try {
    setupAssociations();
    await sequelize.authenticate();
    
    console.log('Querying sqlite_master for tables:');
    const [tables] = await sequelize.query("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';");
    console.log('Tables found:', tables.map((t: any) => t.name).join(', '));
    
    for (const tableObj of tables as any[]) {
      const tableName = tableObj.name;
      console.log(`\nTable: ${tableName}`);
      const columns = await sequelize.getQueryInterface().describeTable(tableName);
      for (const [colName, colMeta] of Object.entries(columns)) {
        console.log(`  - ${colName}: ${(colMeta as any).type} (allowNull: ${(colMeta as any).allowNull}, primaryKey: ${(colMeta as any).primaryKey})`);
      }
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Verification failed:', error);
    process.exit(1);
  }
}

verifyDb();
