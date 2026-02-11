const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const errorHandler = require('./middleware/error.middleware');
const authRoutes = require('./features/auth/auth.routes');
const adminRoutes = require('./features/admin/admin.routes');
const appointmentRoutes = require('./features/appointments/appointment.routes');
const doctorRoutes = require('./features/doctors/doctor.routes');
dotenv.config();

const app = express();


app.use(express.json());


app.use(cors({ origin: true, credentials: true }));

app.use(cookieParser());


app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/doctor', doctorRoutes);

app.use(errorHandler);

module.exports = app;
