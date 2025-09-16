const jwt = require('jsonwebtoken')


module.exports = (req, res, next) => {
const auth = req.headers.authorization
if (!auth) return res.status(401).json({ error: 'No token' })
const token = auth.split(' ')[1]
try {
const payload = jwt.verify(token, process.env.JWT_SECRET)
req.user = { id: payload.id, role: payload.role }
return next()
} catch (err) {
return res.status(401).json({ error: 'Token inválido' })
}
}