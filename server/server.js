
const express = require('express')
const dotenv = require('dotenv')
const path = require('path')
const connectDB = require('./config/db')
const applicationRoutes = require('./routes/applicationRoutes')

dotenv.config({
    path: path.join(__dirname, '.env')
})

const app = express()

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/', (req, res) => {
    res.send('Campus Placement Tracker Backend is Running!')
})

// Application API routes
app.use('/api/applications', applicationRoutes)

// Start server after database connection
connectDB().then(() => {
    app.listen(5000, () => {
        console.log('Server running on port 5000')
    })
})
