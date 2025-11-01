require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const inboxRoutes = require('./routes/inboxRoutes');
const webhookRoutes = require('./routes/webhookRoutes');
const { initRedis } = require('./utils/redisClient');

const PORT = process.env.BACKEND_PORT || 3000;

async function start() {
  const app = express();

  app.use(cors());
  app.use(bodyParser.json());
  app.use(bodyParser.urlencoded({ extended: true }));

  // health
  app.get('/health', (req, res) => res.json({ ok: true }));

  app.use('/api', inboxRoutes);
  app.use('/webhook', webhookRoutes);

  // init redis
  await initRedis();

  app.listen(PORT, () => {
    console.log(`Backend listening on http://localhost:${PORT}`);
  });
}

start().catch(err => {
  console.error('Failed to start server', err);
  process.exit(1);
});
