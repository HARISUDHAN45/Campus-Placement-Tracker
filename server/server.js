
const express = require('express')
const dotenv = require('dotenv')
const path = require('path')
const connectDB = require('./config/db')
const applicationRoutes = require('./routes/applicationRoutes')

dotenv.config({
  path: path.join(__dirname, '.env')
})

const app = express()

// CORS configuration
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173')
  res.header(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, DELETE, OPTIONS'
  )
  res.header('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204)
  }

  next()
})

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/', (req, res) => {
  res.send('Campus Placement Tracker Backend is Running!')
})

// Application routes
app.use('/api/applications', applicationRoutes)

// Connect MongoDB and start server
connectDB()
  .then(() => {
    app.listen(5000, () => {
      console.log('Server running on port 5000')
    })
  })
  .catch((error) => {
    console.error('Failed to start server:', error.message)
  })