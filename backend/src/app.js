const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const authRoutes = require('./routes/auth')
const appointmentRoutes = require('./routes/appointments')


const app = express()


// Middlewares
app.use(helmet())
app.use(express.json())
app.use(cors({ origin: true }))


// Basic rate limiter
const limiter = rateLimit({ windowMs: 1 * 60 * 1000, max: 100 })
app.use(limiter)


// Routes
app.use('/auth', authRoutes)
app.use('/appointments', appointmentRoutes)



app.get('/', (req, res) => res.json({ ok: true, message: 'Clinic Attendance API' }))


module.exports = app