const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

require('dotenv').config()

const authRoutes = require('./routes/authRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes')
const chatRoutes = require('./routes/chatRoutes')
const conversationRoutes = require('./routes/conversationRoutes.js')
const dashboardRoutes = require('./routes/dashboardRoutes.js')
const app = express()
app.use(express.json())
app.use(cors())

app.use('/api/auth', authRoutes)
app.use('/api/chatbots', chatbotRoutes)
app.use('/api/chat', chatRoutes)
app.use('/api/conversations', conversationRoutes)
app.use('/api/dashboard', dashboardRoutes)

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err))


app.get('/', (req, res) => {
    res.send('Backend Running')
})

console.log("Mongo URI exists:", !!process.env.MONGO_URI);
console.log("Mongo URI starts with:", process.env.MONGO_URI?.substring(0, 30));

app.listen(5000, () => {
    console.log('Server Running On Port 5000')
})
