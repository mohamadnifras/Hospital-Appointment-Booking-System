const express = require('express');
const { bookAppointment, getMyAppointments, cancelAppointment } = require('../appointments/appointment.controller');
const { protect } = require('../../middleware/auth.middleware');
const { authorize } = require('../../middleware/role.middleware');

const router = express.Router();


router.use(protect);
router.use(authorize('patient'));
router.post('/book', bookAppointment);
router.get('/my', getMyAppointments);
router.put('/cancel/:id', cancelAppointment);

module.exports = router;
