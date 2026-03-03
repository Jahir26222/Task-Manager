const express = require("express")
const cookieParser  = require('cookie-parser')
const authRouter = require('./routes/auth.routes')
const taskRouter = require('./routes/task.routes')
const cors = require("cors");


const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
  origin: 'http://localhost:5173', // Allow only your frontend
  credentials: true // Allow cookies if needed
}));

app.use('/api/auth', authRouter)
app.use('/api/task', taskRouter)

module.exports = app