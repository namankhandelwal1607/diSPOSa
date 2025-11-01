const { createClient } = require('redis');

let client;
let usingMemory = false;

// Simple in-memory fallback store for demo / testing when Redis is unavailable.
function createMemoryClient() {
  usingMemory = true;
  const hashes = new Map();
  const lists = new Map();
  const ttls = new Map();

  function clearKey(key) {
    hashes.delete(key);
    lists.delete(key);
    ttls.delete(key);
  }

  return {
    async connect() { return; },
    on() {},
    async hSet(key, obj) {
      hashes.set(key, Object.assign({}, hashes.get(key) || {}, obj));
      return 1;
    },
    async hGetAll(key) {
      return hashes.get(key) || {};
    },
    async expire(key, seconds) {
      if (ttls.has(key)) {
        clearTimeout(ttls.get(key).timer);
      }
      const expireAt = Date.now() + seconds * 1000;
      const timer = setTimeout(() => clearKey(key), seconds * 1000);
      ttls.set(key, { expireAt, timer });
      return 1;
    },
    async ttl(key) {
      if (!ttls.has(key)) return -1; // no expire
      const info = ttls.get(key);
      const secs = Math.max(0, Math.floor((info.expireAt - Date.now()) / 1000));
      return secs;
    },
    async rPush(key, value) {
      const arr = lists.get(key) || [];
      arr.push(value);
      lists.set(key, arr);
      return arr.length;
    },
    async lRange(key, start, end) {
      const arr = lists.get(key) || [];
      if (start === 0 && end === -1) return arr.slice();
      // basic slice behavior
      const realEnd = end === -1 ? arr.length - 1 : end;
      return arr.slice(start, realEnd + 1);
    }
  };
}

async function initRedis() {
  if (client) return client;
  // Optionally force in-memory store to avoid creating a redis client that emits errors
  const forceMemory = (process.env.FORCE_MEMORY_REDIS || '').toLowerCase();
  if (forceMemory === '1' || forceMemory === 'true') {
    console.warn('FORCE_MEMORY_REDIS set — using in-memory store (demo only).');
    client = createMemoryClient();
    await client.connect();
    return client;
  }

  const url = process.env.REDIS_URL || 'redis://127.0.0.1:6379';
  client = createClient({ url });
  client.on('error', (err) => console.error('Redis Client Error', err));
  try {
    await client.connect();
    console.log('Connected to Redis');
    return client;
  } catch (err) {
    console.warn('Redis not available, falling back to in-memory store (demo only).', err && err.message);
    client = createMemoryClient();
    await client.connect();
    return client;
  }
}

function getRedis() {
  if (!client) throw new Error('Redis client not initialized. Call initRedis first.');
  return client;
}

module.exports = { initRedis, getRedis, _usingMemory: () => usingMemory };
