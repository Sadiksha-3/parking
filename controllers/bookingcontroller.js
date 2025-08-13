const Booking = require('./models/booking.js');

exports.bookSlot = async (req, res) => {
  const { location, bookingTime } = req.body;
  const booking = await Booking.create({ user: req.user._id, location, bookingTime });
  res.status(201).json(booking);
};

exports.getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).populate('location');
  res.json(bookings);
};
