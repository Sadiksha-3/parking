const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authroutes');
const bookingRoutes = require('./routes/bookingroutes');
const locationroutes = require('./routes/locationRoutes');
const authmiddleware = require('./middleware/authmiddleware');
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authroutes);
app.use('/api/bookings', bookingroutes);
app.use('/api/locations', locationroutes);
app.use('/api/middleware', authmiddleware);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
