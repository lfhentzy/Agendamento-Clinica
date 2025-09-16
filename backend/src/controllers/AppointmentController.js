const Appointment = require('../models/Appointment');

async function hasConflict(date, duration) {
  const start = new Date(date);
  const end = new Date(start.getTime() + duration * 60000);

  const conflicts = await Appointment.find({
    date: { $lt: end },
    $expr: { $gt: [{ $add: ["$date", { $multiply: ["$duration", 60000] }] }, start] }
  });

  return conflicts.length > 0;
}

// Listar agendamentos
async function listAppointments(req, res) {
  try {
    const appointments = await Appointment.find();
    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao listar agendamentos' });
  }
}

// Criar agendamento
async function createAppointment(req, res) {
  const { patientName, professional, date, duration, reason, cep } = req.body;

  if (!patientName || !date || !duration) {
    return res.status(400).json({ error: 'Campos obrigatórios não preenchidos' });
  }

  try {
    // Converte string "YYYY-MM-DDTHH:mm" em Date
    const appointmentDate = new Date(date);

    // Verifica conflito de horário
    const conflict = await hasConflict(appointmentDate, duration);
    if (conflict) {
      return res.status(400).json({ error: 'Já existe um agendamento nesse horário' });
    }

    const newAppointment = new Appointment({
      patientName,
      professional,
      date: appointmentDate,
      duration,
      reason,
      cep
    });

    const savedAppointment = await newAppointment.save();
    res.status(201).json(savedAppointment);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar agendamento' });
  }
}

module.exports = {
  listAppointments,
  createAppointment
};
