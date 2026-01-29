import MaidReg from '../models/MaidReg.js'
import { getIO } from '../config/socket.js';

// @desc    Register a new maid
// @route   POST /api/maids/register
// @access  Public
export const registerMaid = async (req, res) => {
   try {
      const { name, phone, email, aadharNumber, pincode, locality, services } =
         req.body

      // Validate services
      if (!services || !Array.isArray(services) || services.length === 0) {
         return res
            .status(400)
            .json({ message: 'At least one service must be selected' })
      }

      // Check if maid already exists with the same email, phone or aadhar
      const existingMaid = await MaidReg.findOne({
         $or: [{ email }, { phone }, { aadharNumber }],
      })

      if (existingMaid) {
         if (existingMaid.email === email) {
            return res.status(400).json({ message: 'Email already registered' })
         }
         if (existingMaid.phone === phone) {
            return res
               .status(400)
               .json({ message: 'Phone number already registered' })
         }
         if (existingMaid.aadharNumber === aadharNumber) {
            return res
               .status(400)
               .json({ message: 'Aadhar number already registered' })
         }
      }

      // Create new maid registration
      const maid = await MaidReg.create({
         name,
         phone,
         email,
         aadharNumber,
         pincode,
         locality,
         services,
         status: 'pending',
      })

      if (maid) {
         // Emit a WebSocket event
         getIO().emit('new_maid_registration', maid);
         
         res.status(201).json({
            _id: maid._id,
            name: maid.name,
            services: maid.services,
            status: maid.status,
            message: 'Registration successful. Our team will contact you soon.',
         })
      } else {
         res.status(400).json({ message: 'Invalid maid data' })
      }
   } catch (error) {
      console.error(`Error in maid registration: ${error.message}`)

      // Handle validation errors
      if (error.name === 'ValidationError') {
         const errors = Object.values(error.errors).map((err) => err.message)
         return res.status(400).json({
            message: 'Validation error',
            errors,
         })
      }

      res.status(500).json({ message: 'Server error', error: error.message })
   }
}

// @desc    Get all maid registrations
// @route   GET /api/maids
// @access  Private/Admin
export const getMaids = async (req, res) => {
   try {
      const maids = await MaidReg.find({}).sort({ createdAt: -1 })
      res.json(maids)
   } catch (error) {
      console.error(`Error fetching maids: ${error.message}`)
      res.status(500).json({ message: 'Server error', error: error.message })
   }
}

// @desc    Update maid status
// @route   PUT /api/maids/:id
// @access  Private/Admin
export const updateMaidStatus = async (req, res) => {
   try {
      const { status } = req.body

      if (!['pending', 'approved', 'rejected', 'active'].includes(status)) {
         return res.status(400).json({ message: 'Invalid status' })
      }

      const maid = await MaidReg.findById(req.params.id)

      if (maid) {
         maid.status = status
         const updatedMaid = await maid.save()
         res.json(updatedMaid)
      } else {
         res.status(404).json({ message: 'Maid not found' })
      }
   } catch (error) {
      console.error(`Error updating maid status: ${error.message}`)
      res.status(500).json({ message: 'Server error', error: error.message })
   }
}
