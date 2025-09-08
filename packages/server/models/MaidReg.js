//* Maid Registration Schema
import mongoose from 'mongoose'

const maidSchema = new mongoose.Schema(
   {
      name: {
         type: String,
         required: [true, 'Name is required'],
         trim: true,
         minlength: [2, 'Name must be at least 2 characters'],
         maxlength: [50, 'Name cannot exceed 50 characters'],
      },
      phone: {
         type: String,
         required: [true, 'Phone number is required'],
         match: [/^\d{10}$/, 'Phone number must be exactly 10 digits'],
         unique: true,
      },
      email: {
         type: String,
         required: [true, 'Email is required'],
         unique: true,
         lowercase: true,
         match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email'],
      },
      aadharNumber: {
         type: String,
         required: [true, 'Aadhar number is required'],
         match: [/^\d{12}$/, 'Aadhar number must be exactly 12 digits'],
         unique: true,
      },
      pincode: {
         type: String,
         required: [true, 'Pincode is required'],
         match: [/^\d{6}$/, 'Pincode must be exactly 6 digits'],
      },
      locality: {
         type: String,
         required: [true, 'Locality is required'],
         enum: [
            'Andheri West',
            'Bandra West',
            'Juhu',
            'Powai',
            'Malad West',
            'Goregaon West',
            'Borivali West',
            'Kandivali West',
            'Dahisar West',
            'Mira Road',
            'Bhayandar West',
            'Thane West',
            'Mulund West',
            'Bhandup West',
            'Kanjurmarg West',
            'Vikhroli West',
            'Ghatkopar West',
            'Kurla West',
            'Sion West',
            'Matunga West',
            'Dadar West',
            'Prabhadevi',
            'Worli',
            'Lower Parel',
            'Mahalaxmi',
            'Byculla',
            'Mazgaon',
            'Dockyard Road',
            'Sandhurst Road',
            'Masjid Bunder',
            'Marine Lines',
            'Charni Road',
            'Grant Road',
            'Mumbai Central',
            'Mahalaxmi',
            'Lower Parel',
            'Elphinstone Road',
            'Prabhadevi',
            'Dadar',
            'Matunga',
            'Sion',
            'Kurla',
            'Vidyavihar',
            'Ghatkopar',
            'Vikhroli',
            'Kanjurmarg',
            'Bhandup',
            'Nahur',
            'Mulund',
            'Thane',
         ],
      },
      status: {
         type: String,
         enum: ['pending', 'approved', 'rejected', 'active'],
         default: 'pending',
      },
      registrationDate: {
         type: Date,
         default: Date.now,
      },
   },
   {
      timestamps: true,
   }
)

//* Create and export the model
const MaidReg = mongoose.model('MaidReg', maidSchema)

export default MaidReg
