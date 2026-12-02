const request = require('supertest');

const mockQuery = jest.fn();

jest.mock('pg', () => {
  return {
    Pool: jest.fn(() => ({ query: mockQuery }))
  };
});

const app = require('../src/app');

describe('Shadow Access API', () => {
  beforeEach(() => {
    mockQuery.mockReset();
  });

  it('returns health status', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('reports whether optional dungeon assets are available', async () => {
    const response = await request(app).get('/api/game-assets');
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      dungeonBackground: expect.any(Boolean),
      playerWalk: expect.any(Boolean),
      playerAnimations: {
        running: {
          east: expect.arrayContaining([
            'assets/game/characters/player/Running/east/frame_000.png'
          ]),
          west: expect.arrayContaining([
            'assets/game/characters/player/Running/west/frame_000.png'
          ])
        },
        idle: {
          south: expect.arrayContaining([
            'assets/game/characters/player/Idle/south/frame_000.png'
          ]),
          east: expect.arrayContaining([
            'assets/game/characters/player/Idle/east/frame_000.png'
          ])
        }
      }
    });
    expect(response.body.playerAnimations.running.east).toHaveLength(8);
    expect(response.body.playerAnimations.running.west).toHaveLength(8);
    expect(response.body.playerAnimations.idle.south).toHaveLength(8);
    expect(response.body.playerAnimations.idle.east).toHaveLength(8);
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
