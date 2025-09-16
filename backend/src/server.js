require('dotenv').config()
const mongoose = require('mongoose')
const app = require('./app')


const PORT = process.env.PORT || 4000


async function start() {
try {
await mongoose.connect(process.env.MONGO_URI, { dbName: 'clinicdb' })
console.log('Connected to MongoDB')


app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
} catch (err) {
console.error('Failed to start server:', err)
process.exit(1)
}
}


start()