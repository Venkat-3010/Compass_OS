import sequelize from '../../src/config/database';
import { setupAssociations } from '../../src/models';

/**
 * Initializes the test database by setting up model associations and syncing schemas.
 */
export async function initTestDb(): Promise<void> {
  setupAssociations();
  await sequelize.sync({ force: true });
}

/**
 * Clears all records from all tables to isolate test cases.
 */
export async function clearDatabase(): Promise<void> {
  const dialect = sequelize.getDialect();

  if (dialect === 'sqlite') {
    // Disable foreign key checks for SQLite
    await sequelize.query('PRAGMA foreign_keys = OFF;');

    // Retrieve all tables in the database
    const tables = await sequelize.getQueryInterface().showAllTables();

    for (const table of tables) {
      if (table === 'sqlite_sequence') continue;
      
      // Delete all records from the table
      await sequelize.query(`DELETE FROM \`${table}\`;`);
      
      // Reset autoincrement sequence
      await sequelize.query(`DELETE FROM sqlite_sequence WHERE name='${table}';`).catch(() => {});
    }

    // Re-enable foreign key checks
    await sequelize.query('PRAGMA foreign_keys = ON;');
  } else {
    // Fallback for other dialects (e.g. MS SQL)
    await sequelize.query('EXEC sp_MSforeachtable "ALTER TABLE ? NOCHECK CONSTRAINT all";');
    const tables = await sequelize.getQueryInterface().showAllTables();
    for (const table of tables) {
      await sequelize.query(`DELETE FROM [${table}];`);
      await sequelize.query(`DBCC CHECKIDENT ('${table}', RESEED, 0);`).catch(() => {});
    }
    await sequelize.query('EXEC sp_MSforeachtable "ALTER TABLE ? WITH CHECK CHECK CONSTRAINT all";');
  }
}

/**
 * Closes the test database connection.
 */
export async function closeTestDb(): Promise<void> {
  await sequelize.close();
}
