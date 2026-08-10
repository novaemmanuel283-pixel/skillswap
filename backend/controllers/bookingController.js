const Booking = require('../models/booking');

// @desc Create a new booking (student books a mentor)
const createBooking = async (req, res) => {
  try {
    const { mentorId, skill, startTime, endTime, notes } = req.body;

    if (!mentorId || !skill || !startTime || !endTime) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Check for conflicting bookings for this mentor at this time
    const conflict = await Booking.findOne({
      mentor: mentorId,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        {
          startTime: { $lt: new Date(endTime) },
          endTime: { $gt: new Date(startTime) },
        },
      ],
    });

    if (conflict) {
      return res.status(400).json({ message: 'This time slot is already booked' });
    }

    const booking = await Booking.create({
      mentor: mentorId,
      student: req.user._id,
      skill,
      startTime,
      endTime,
      notes,
    });

    res.status(201).json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all bookings for the logged-in user (as student or mentor)
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      $or: [{ student: req.user._id }, { mentor: req.user._id }],
    })
      .populate('mentor', 'name email')
      .populate('student', 'name email')
      .sort({ startTime: 1 });

    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc Update booking status (confirm/cancel/complete)
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const isParticipant =
      booking.mentor.toString() === req.user._id.toString() ||
      booking.student.toString() === req.user._id.toString();

    if (!isParticipant) {
      return res.status(403).json({ message: 'Not authorized to update this booking' });
    }

    booking.status = status;
    await booking.save();

    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getMyBookings, updateBookingStatus };