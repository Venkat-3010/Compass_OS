import { User } from '../src/models';
import sequelize from '../src/config/database';
import { TestAgent } from './helpers/authHelper';

describe('Test Infrastructure Database Verification', () => {
  it('should connect to the isolated SQLite test database', () => {
    expect(sequelize.getDialect()).toBe('sqlite');
    
    const storagePath = (sequelize as any).options?.storage;
    expect(storagePath).toBeDefined();
    expect(storagePath).toContain('database.test.');
  });

  it('should successfully insert data into the test database', async () => {
    const user = await User.create({
      email: 'infra-test@example.com',
      passwordHash: 'dummy_hash',
      firstName: 'Infra',
      lastName: 'Tester',
    });

    expect(user.id).toBeDefined();
    expect(user.email).toBe('infra-test@example.com');

    const found = await User.findOne({ where: { email: 'infra-test@example.com' } });
    expect(found).not.toBeNull();
    expect(found!.id).toBe(user.id);
  });

  it('should verify that beforeEach hook cleanly wipes the database', async () => {
    // The previous test's user should have been cleared by clearDatabase in beforeEach
    const count = await User.count();
    expect(count).toBe(0);

    const found = await User.findOne({ where: { email: 'infra-test@example.com' } });
    expect(found).toBeNull();
  });
});

describe('TestAgent Helper', () => {
  it('should create requests and inject Authorization header when token is set', async () => {
    const agent = new TestAgent();
    agent.setAccessToken('my-secret-token');

    const getReq = agent.get('/test-route');
    expect((getReq as any).header['Authorization']).toBe('Bearer my-secret-token');
    await getReq.catch(() => {});

    const postReq = agent.post('/test-route');
    expect((postReq as any).header['Authorization']).toBe('Bearer my-secret-token');
    await postReq.catch(() => {});

    const putReq = agent.put('/test-route');
    expect((putReq as any).header['Authorization']).toBe('Bearer my-secret-token');
    await putReq.catch(() => {});

    const patchReq = agent.patch('/test-route');
    expect((patchReq as any).header['Authorization']).toBe('Bearer my-secret-token');
    await patchReq.catch(() => {});

    const deleteReq = agent.delete('/test-route');
    expect((deleteReq as any).header['Authorization']).toBe('Bearer my-secret-token');
    await deleteReq.catch(() => {});
  });

  it('should not inject Authorization header when token is null', async () => {
    const agent = new TestAgent();
    const getReq = agent.get('/test-route');
    expect((getReq as any).header['Authorization']).toBeUndefined();
    await getReq.catch(() => {});
  });
});
