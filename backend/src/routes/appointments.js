const express = require('express');
const router = express.Router();
const AppointmentController = require('../controllers/AppointmentController');

// Rotas
router.get('/', AppointmentController.listAppointments);
router.post('/', AppointmentController.createAppointment);

module.exports = router;
