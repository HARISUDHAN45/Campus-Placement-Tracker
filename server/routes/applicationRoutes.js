
const express = require('express')
const mongoose = require('mongoose')
const Application = require('../models/Application')

const router = express.Router()

// CREATE application
router.post('/', async (req, res) => {
    try {
        const { company, role, status, interviewDate, notes } = req.body

        if (!company?.trim() || !role?.trim()) {
            return res.status(400).json({
                message: 'Company and role are required'
            })
        }

        const application = await Application.create({
            company,
            role,
            status,
            interviewDate: interviewDate || null,
            notes
        })

        res.status(201).json({
            message: 'Application created successfully',
            application
        })
    } catch (error) {
        console.error('CREATE ERROR:', error)
        res.status(400).json({ message: error.message })
    }
})

// READ all applications
router.get('/', async (req, res) => {
    try {
        const applications = await Application.find().sort({ createdAt: -1 })
        res.status(200).json(applications)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

// READ one application
router.get('/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: 'Invalid application ID' })
        }

        const application = await Application.findById(req.params.id)

        if (!application) {
            return res.status(404).json({ message: 'Application not found' })
        }

        res.status(200).json(application)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

// UPDATE application
router.put('/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: 'Invalid application ID' })
        }

        const allowedFields = ['company', 'role', 'status', 'interviewDate', 'notes']
        const updates = {}

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field]
            }
        })

        const application = await Application.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        )

        if (!application) {
            return res.status(404).json({ message: 'Application not found' })
        }

        res.status(200).json({
            message: 'Application updated successfully',
            application
        })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

// DELETE application
router.delete('/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: 'Invalid application ID' })
        }

        const application = await Application.findByIdAndDelete(req.params.id)

        if (!application) {
            return res.status(404).json({ message: 'Application not found' })
        }

        res.status(200).json({ message: 'Application deleted successfully' })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

module.exports = router
