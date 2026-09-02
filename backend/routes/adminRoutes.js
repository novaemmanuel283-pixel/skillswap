const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  deleteUser,
  getAllBookings,
  getStats,
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { isAdmin } = require('../middleware/adminMiddleware');

router.get('/stats', protect, isAdmin, getStats);
router.get('/users', protect, isAdmin, getAllUsers);
router.delete('/users/:id', protect, isAdmin, deleteUser);
router.get('/bookings', protect, isAdmin, getAllBookings);

module.exports = router;