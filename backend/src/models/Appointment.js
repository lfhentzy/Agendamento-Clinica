const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  patientName: {
    type: String,
    required: true
  },
  professional: {
    type: String
  },
  date: {               
    type: Date,
    required: true
  },
  duration: {           // em minutos
    type: Number,
    required: true
  },
  reason: {
    type: String
  },
  cep: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', AppointmentSchema);
