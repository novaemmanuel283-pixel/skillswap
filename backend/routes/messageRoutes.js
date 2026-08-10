const express = require('express');
const router = express.Router();
const { getChatHistory } = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:userId', protect, getChatHistory);

module.exports = router;