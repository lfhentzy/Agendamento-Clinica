const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')


const SALT_ROUNDS = 10


async function register(req, res) {
try {
const { name, email, password, role, phone, address } = req.body
if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' })


const existing = await User.findOne({ email })
if (existing) return res.status(409).json({ error: 'Email already registered' })


const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
const user = await User.create({ name, email, passwordHash, role: role || 'patient', phone, address })


return res.status(201).json({ id: user._id, email: user.email })
} catch (err) {
console.error(err)
return res.status(500).json({ error: 'Server error' })
}
}


async function login(req, res) {
try {
const { email, password } = req.body
if (!email || !password) return res.status(400).json({ error: 'Missing fields' })


const user = await User.findOne({ email })
if (!user) return res.status(401).json({ error: 'Invalid credentials' })


const ok = await bcrypt.compare(password, user.passwordHash)
if (!ok) return res.status(401).json({ error: 'Invalid credentials' })


const payload = { id: user._id, role: user.role }
const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' })


return res.json({ token })
} catch (err) {
console.error(err)
return res.status(500).json({ error: 'Server error' })
}
}


async function me(req, res) {
const user = await User.findById(req.user.id).select('-passwordHash')
return res.json(user)
}


module.exports = { register, login, me }