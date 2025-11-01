const { getRedis } = require('../utils/redisClient');
const { v4: uuidv4 } = require('uuid');

function inboxMetaKey(id) { return `inbox:${id}:meta`; }
function inboxMessagesKey(id) { return `inbox:${id}:messages`; }

// Mailgun posts form-encoded fields. We accept common fields: from, subject, recipient, body-plain, stripped-text
async function mailgunInbound(req, res) {
  try {
    console.log('Webhook received:', {
      body: req.body,
      headers: req.headers
    });
    
    const redis = getRedis();

    // mailgun sends different names; check common ones
    const from = req.body.from || req.body['sender'] || '';
    const subject = req.body.subject || '(no subject)';
    const body = req.body['body-plain'] || req.body['stripped-text'] || req.body.text || '';
    const recipient = req.body.recipient || req.body.to || req.body['Recipient'] || '';
    
    console.log('Parsed fields:', { from, subject, body, recipient });

    // Try to extract local part (inbox id)
    let local = '';
    if (recipient && recipient.includes('@')) {
      local = recipient.split('@')[0];
    } else {
      // sometimes recipient comes as an array or with name: "Foo <local@domain>"
      const r = (req.body.to || '') + ' ' + (req.body.recipient || '');
      const m = r.match(/([A-Za-z0-9._%+-]+)@[A-Za-z0-9.-]+/);
      if (m) local = m[1];
    }

    if (!local) {
      console.warn('Could not identify inbox from recipient', recipient);
      return res.status(400).json({ error: 'No inbox recipient found' });
    }

    const metaKey = inboxMetaKey(local);
    const messagesKey = inboxMessagesKey(local);

    const meta = await redis.hGetAll(metaKey);
    if (!meta || Object.keys(meta).length === 0) {
      // Inbox not found or expired — silently accept to avoid bouncing
      console.warn('Inbox not found or expired for', local);
      return res.status(200).json({ ok: false, note: 'Inbox not found or expired' });
    }

    const message = {
      id: uuidv4(),
      from,
      subject,
      body,
      receivedAt: Date.now()
    };

    await redis.rPush(messagesKey, JSON.stringify(message));
    console.log('Message stored:', { messagesKey, message });

    // Ensure TTL on messages and meta stays in sync
    const ttl = await redis.ttl(metaKey);
    if (ttl > 0) {
      await redis.expire(messagesKey, ttl);
      await redis.expire(metaKey, ttl);
    }
    
    // Verify message was stored
    const messages = await redis.lRange(messagesKey, 0, -1);
    console.log('Current messages:', { messagesKey, count: messages.length });

    return res.json({ ok: true });
  } catch (err) {
    console.error('Webhook error', err);
    return res.status(500).json({ error: 'internal' });
  }
}

module.exports = { mailgunInbound };
