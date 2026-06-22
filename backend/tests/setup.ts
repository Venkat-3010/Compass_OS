import * as path from 'path';

// Set the environment variable JEST_TEST_NAME dynamically using expect.getState().testPath
const testPath = expect.getState().testPath;
const testFile = testPath ? path.basename(testPath) : '';
const testName = testFile.replace(/\.test\.[jt]s$/, '').replace(/\.[jt]s$/, '');
process.env.JEST_TEST_NAME = testName;

// Replace static imports of dbHelper with dynamic require statements executed after JEST_TEST_NAME is assigned
const { initTestDb, clearDatabase, closeTestDb } = require('./helpers/dbHelper');

// Increase Jest timeout for DB initialization
jest.setTimeout(10000);

beforeAll(async () => {
  // Safeguard: Ensure NODE_ENV is test
  if (process.env.NODE_ENV !== 'test') {
    throw new Error('Database safety check: NODE_ENV must be set to "test" to run tests.');
  }
  await initTestDb();
});

beforeEach(async () => {
  await clearDatabase();
});

afterAll(async () => {
  await closeTestDb();
});

