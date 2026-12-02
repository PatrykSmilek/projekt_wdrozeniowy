const app = require('./app');
const { ensureSchema } = require('./db');

const port = process.env.PORT || 3000;

async function start() {
  try {
    await ensureSchema();
    app.listen(port, () => {
      console.log(`Shadow Access API działa na porcie ${port}`);
    });
  } catch (err) {
    console.error('Schema migration failed', err);
    process.exit(1);
  }
}

if (require.main === module) {
  start();
}

module.exports = { start };
