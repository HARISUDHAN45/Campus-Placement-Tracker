
const mongoose = require('mongoose')

const applicationSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: true,
            trim: true
        },
        role: {
            type: String,
            required: true,
            trim: true
        },
        status: {
            type: String,
            enum: ['Applied', 'Assessment', 'Interview', 'Selected', 'Rejected'],
            default: 'Applied'
        },
        appliedDate: {
            type: Date,
            default: Date.now
        },
        interviewDate: {
            type: Date,
            default: null
        },
        notes: {
            type: String,
            trim: true,
            default: ''
        }
    },
    {
        timestamps: true
    }
)

const Application = mongoose.model('Application', applicationSchema)

module.exports = Application
