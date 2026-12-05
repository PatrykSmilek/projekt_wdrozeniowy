const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const { createAssetsRouter } = require('./routes/assets');
const progressRouter = require('./routes/progress');
const attemptsRouter = require('./routes/attempts');

const app = express();
const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map(origin => origin.trim()).filter(Boolean)
  : false;
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '16kb' }));

const rootDir = path.resolve(__dirname, '..', '..');
const publicRoot = path.join(rootDir, 'public');
const frontendRoot = path.join(rootDir, 'frontend');
const staticRoot = fs.existsSync(publicRoot) ? publicRoot : frontendRoot;

app.use(express.static(staticRoot));

app.get('/', (req, res) => {
  res.sendFile(path.join(staticRoot, 'index.html'));
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use(createAssetsRouter(staticRoot));
app.use(progressRouter);
app.use(attemptsRouter);

module.exports = app;
