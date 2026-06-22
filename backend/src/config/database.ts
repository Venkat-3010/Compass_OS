import { Sequelize } from 'sequelize';
import path from 'path';
import 'dotenv/config';

let sequelize: Sequelize;

const useMsSql = !!(
  process.env.DB_HOST &&
  process.env.DB_USER &&
  process.env.DB_PASSWORD &&
  process.env.DB_NAME
);

if (process.env.NODE_ENV === 'test') {
  const workerId = process.env.JEST_WORKER_ID || '1';
  const testSuffix = process.env.JEST_TEST_NAME ? `${process.env.JEST_TEST_NAME}_${workerId}` : workerId;
  const dbPath = path.join(__dirname, `../../database.test.${testSuffix}.sqlite`);
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: dbPath,
    logging: false,
    pool: {
      max: 1,
      min: 0,
      acquire: 30000,
      idle: 10000,
      afterConnect: (conn: any, cb: any) => {
        conn.run('PRAGMA foreign_keys = ON;', cb);
      },
    } as any,
  });
} else if (useMsSql) {
  sequelize = new Sequelize(
    process.env.DB_NAME!,
    process.env.DB_USER!,
    process.env.DB_PASSWORD!,
    {
      host: process.env.DB_HOST,
      dialect: 'mssql',
      dialectOptions: {
        options: {
          encrypt: true,
          enableArithAbort: true,
        },
      },
      logging: false,
    }
  );
} else {
  const dbPath = path.join(__dirname, '../../../database.sqlite');
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: dbPath,
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
      afterConnect: (conn: any, cb: any) => {
        conn.run('PRAGMA foreign_keys = ON;', cb);
      },
    } as any,
  });
}

export default sequelize;
