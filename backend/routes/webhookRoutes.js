const express = require('express');
const router = express.Router();
const WebhookController = require('../controllers/webhookController');

router.post('/mailgun', WebhookController.mailgunInbound);

module.exports = router;
