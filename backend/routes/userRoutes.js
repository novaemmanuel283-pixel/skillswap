const express = require('express');
const router = express.Router();
const {
  getMe,
  updateProfile,
  getUserProfile,
  searchUsers,
  getMatches,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/me', protect, getMe);
router.put('/me', protect, upload.single('profilePicture'), updateProfile);
router.get('/search', protect, searchUsers);
router.get('/matches', protect, getMatches);
router.get('/:id', protect, getUserProfile);

module.exports = router;