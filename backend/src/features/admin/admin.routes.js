const express = require('express');
const { getAllDoctors, createDoctor, getDoctor, updateDoctor, deleteDoctor, adminGetAllAppointments  } = require('./admin.controller');
const { protect } = require('../../middleware/auth.middleware');
const { authorize } = require('../../middleware/role.middleware');

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.get('/doctors', getAllDoctors);
router.post('/doctors', createDoctor );
router.get('/doctors/:id', getDoctor );
router.put('/doctors/:id', updateDoctor );
router.delete('/doctors/:id', deleteDoctor );
router.get('/appointments', adminGetAllAppointments );

module.exports = router;
