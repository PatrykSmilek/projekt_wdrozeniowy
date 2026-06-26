const request = require('supertest');

const mockQuery = jest.fn();

jest.mock('pg', () => {
  return {
    Pool: jest.fn(() => ({ query: mockQuery }))
  };
});

const app = require('../server');

describe('Shadow Access API', () => {
  beforeEach(() => {
    mockQuery.mockReset();
  });

  it('returns health status', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('returns user progress from GET /api/progress/:username', async () => {
    mockQuery.mockResolvedValueOnce({ rowCount: 1, rows: [{ username: 'adam', security_score: 50, current_screen: 'screen-good', track: 'it', updated_at: '2026-06-26T00:00:00Z' }] });

    const response = await request(app).get('/api/progress/adam');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ username: 'adam', security_score: 50, current_screen: 'screen-good', track: 'it', updated_at: '2026-06-26T00:00:00Z' });
    expect(mockQuery).toHaveBeenCalledWith(
      'SELECT username, security_score, current_screen, track, updated_at FROM user_progress WHERE username = $1',
      ['adam']
    );
  });

  it('creates or updates progress via POST /api/progress', async () => {
    mockQuery.mockResolvedValueOnce({ rows: [{ username: 'adam', security_score: 100, current_screen: 'screen-good', track: 'it', updated_at: '2026-06-26T00:00:00Z' }] });

    const response = await request(app)
      .post('/api/progress')
      .send({ username: 'adam', security_score: 100, currentScreen: 'screen-good', track: 'it' })
      .set('Content-Type', 'application/json');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ username: 'adam', security_score: 100, current_screen: 'screen-good', track: 'it', updated_at: '2026-06-26T00:00:00Z' });
    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO user_progress'),
      ['adam', 100, 'screen-good', 'it']
    );
  });
});
