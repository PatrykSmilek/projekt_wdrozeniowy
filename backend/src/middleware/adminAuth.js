const crypto = require('crypto');

function extractToken(req) {
  const headerKey = req.get('x-admin-key');
  if (typeof headerKey === 'string' && headerKey.trim()) {
    return headerKey.trim();
  }

  const authHeader = req.get('authorization');
  if (typeof authHeader === 'string' && /^Bearer\s+/i.test(authHeader)) {
    return authHeader.replace(/^Bearer\s+/i, '').trim();
  }

  return null;
}

function safeCompare(expected, actual) {
  const expectedBuf = Buffer.from(expected, 'utf8');
  const actualBuf = Buffer.from(actual, 'utf8');
  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

function requireAdmin(req, res, next) {
  const configuredKey = process.env.ADMIN_API_KEY?.trim();
  if (!configuredKey) {
    return res.status(503).json({
      error: 'Endpoint administracyjny wyłączony – ustaw ADMIN_API_KEY w pliku .env'
    });
  }

  const providedKey = extractToken(req);
  if (!providedKey || !safeCompare(configuredKey, providedKey)) {
    return res.status(401).json({ error: 'Brak lub nieprawidłowy klucz administratora' });
  }

  return next();
}

module.exports = { requireAdmin };
