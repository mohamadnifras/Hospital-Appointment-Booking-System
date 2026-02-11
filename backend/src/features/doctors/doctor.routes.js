const express = require('express');
const { getDoctorAppointments, doctorUpdateOrDelete } = require('./doctor.controller');
const { protect } = require('../../middleware/auth.middleware');
const { authorize } = require('../../middleware/role.middleware');

const router = express.Router();

router.use(protect);
router.use(authorize('doctor'));
router.get('/appointments', getDoctorAppointments);
router.patch('/appointments/action/:id', doctorUpdateOrDelete);

module.exports = router;