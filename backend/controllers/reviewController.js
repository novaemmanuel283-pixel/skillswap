const Review = require('../models/review');
const Booking = require('../models/booking');
const User = require('../models/user');

// @desc Submit a review (only allowed after a completed booking)
const createReview = async (req, res) => {
  try {
    const { bookingId, revieweeId, rating, comment } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.status !== 'completed') {
      return res.status(400).json({ message: 'Can only review completed bookings' });
    }

    const isParticipant =
      booking.mentor.toString() === req.user._id.toString() ||
      booking.student.toString() === req.user._id.toString();

    if (!isParticipant) {
      return res.status(403).json({ message: 'Not authorized to review this booking' });
    }

    const existingReview = await Review.findOne({
      booking: bookingId,
      reviewer: req.user._id,
    });

    if (existingReview) {
      return res.status(400).json({ message: 'You already reviewed this booking' });
    }

    const review = await Review.create({
      booking: bookingId,
      reviewer: req.user._id,
      reviewee: revieweeId,
      rating,
      comment,
    });

    res.status(201).json(review);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all reviews for a specific user (their public rating history)
const getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ reviewee: req.params.userId })
      .populate('reviewer', 'name')
      .sort({ createdAt: -1 });

    const avgRating =
      reviews.length > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : 0;

    res.json({
      reviews,
      averageRating: Math.round(avgRating * 10) / 10,
      totalReviews: reviews.length,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createReview, getUserReviews };