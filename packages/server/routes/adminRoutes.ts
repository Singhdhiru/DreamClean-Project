import express from 'express'
import { 
   registerAdmin, 
   loginAdmin, 
   getAdminProfile, 
   verifyAdminToken 
} from '../controllers/adminController.js'
import { adminAuth } from '../middleware/adminAuth.js'

const router = express.Router()

// Public routes
router.post('/register', registerAdmin)
router.post('/login', loginAdmin)

// Protected routes
router.get('/profile', adminAuth, getAdminProfile)
router.get('/verify', adminAuth, verifyAdminToken)

export default router