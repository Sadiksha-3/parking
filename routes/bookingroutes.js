const express = require('express');
const { bookSlot, getMyBookings } = require('./controllers/bookingController');
const { protect } = require('./middleware/authmiddleware');

const router = express.Router();

router.post('/', protect, bookSlot);
router.get('/me', protect, getMyBookings);

module.exports = router;
