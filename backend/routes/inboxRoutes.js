const express = require('express');
const router = express.Router();
const InboxController = require('../controllers/inboxController');

router.post('/inboxes', InboxController.createInbox);
router.get('/inboxes/:inboxId', InboxController.getInbox);
router.get('/inboxes/:inboxId/messages', InboxController.getMessages);

module.exports = router;
