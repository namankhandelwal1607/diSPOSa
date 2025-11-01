const { getRedis } = require('../utils/redisClient');
const { v4: uuidv4 } = require('uuid');

const MAIL_DOMAIN = process.env.MAIL_DOMAIN || 'example.com';
const TTL_MIN = parseInt(process.env.INBOX_TTL_MINUTES || '10', 10);

function inboxMetaKey(id) { return `inbox:${id}:meta`; }
function inboxMessagesKey(id) { return `inbox:${id}:messages`; }

async function createInbox(req, res) {
  const redis = getRedis();
  const inboxId = uuidv4().replace(/-/g, '').slice(0, 10);
  const email = `${inboxId}@${MAIL_DOMAIN}`;
  const createdAt = Date.now();
  const ttlSeconds = TTL_MIN * 60;

  const metaKey = inboxMetaKey(inboxId);
  const messagesKey = inboxMessagesKey(inboxId);

  await redis.hSet(metaKey, {
    email,
    createdAt: createdAt.toString(),
    ttlMinutes: TTL_MIN.toString()
  });

  // Set TTL on both meta and messages key (messages may be empty)
  await redis.expire(metaKey, ttlSeconds);
  await redis.expire(messagesKey, ttlSeconds);

  res.json({ inboxId, emailAddress: email, expiresIn: ttlSeconds });
}

async function getInbox(req, res) {
  const redis = getRedis();
  const { inboxId } = req.params;
  const metaKey = inboxMetaKey(inboxId);
  const meta = await redis.hGetAll(metaKey);
  if (!meta || Object.keys(meta).length === 0) {
    return res.status(404).json({ error: 'Inbox not found or expired' });
  }
  const ttl = await redis.ttl(metaKey);
  res.json({ email: meta.email, createdAt: parseInt(meta.createdAt, 10), ttlSeconds: ttl });
}

async function getMessages(req, res) {
  const redis = getRedis();
  const { inboxId } = req.params;
  const metaKey = inboxMetaKey(inboxId);
  const messagesKey = inboxMessagesKey(inboxId);

  const meta = await redis.hGetAll(metaKey);
  if (!meta || Object.keys(meta).length === 0) {
    return res.status(404).json({ error: 'Inbox not found or expired' });
  }

  const raw = await redis.lRange(messagesKey, 0, -1);
  const messages = raw.map(r => {
    try { return JSON.parse(r); } catch (e) { return null; }
  }).filter(Boolean).reverse(); // reverse to show oldest first

  const ttl = await redis.ttl(metaKey);
  res.json({ messages, ttlSeconds: ttl });
}

module.exports = { createInbox, getInbox, getMessages };
