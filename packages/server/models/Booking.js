//* Booking Schema
import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema(
   {
      services: {
         type: [String],
         required: [true, 'At least one service is required'],
         validate: {
            validator: function(services) {
               return services && services.length > 0;
            },
            message: 'At least one service must be selected'
         },
         enum: [
            'Full-Time Maid',
            'Part-Time Maid',
            'Cook',
            'Babysitter',
            'Elderly Care',
            'Japa Maid',
            'Driver',
         ],
      },
      customerDetails: {
         name: {
            type: String,
            required: [true, 'Customer name is required'],
            trim: true,
            minlength: [2, 'Name must be at least 2 characters'],
            maxlength: [50, 'Name cannot exceed 50 characters'],
         },
         phone: {
            type: String,
            required: [true, 'Phone number is required'],
            match: [/^\d{10}$/, 'Phone number must be exactly 10 digits'],
         },
         email: {
            type: String,
            required: [true, 'Email is required'],
            lowercase: true,
            match: [
               /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
               'Please provide a valid email',
            ],
         },
         city: {
            type: String,
            required: [true, 'City is required'],
            default: 'Mumbai',
         },
         locality: {
            type: String,
            required: [true, 'Locality is required'],
            trim: true,
         },
      },
      preferences: {
         timing: {
            type: String,
            required: [true, 'Timing is required'],
            enum: ['8', '10', '12'],
         },
         minSalary: {
            type: Number,
            required: [true, 'Minimum salary is required'],
            min: [0, 'Minimum salary must be positive'],
         },
      },
      status: {
         type: String,
         enum: [
            'pending',
            'confirmed',
            'in_progress',
            'completed',
            'cancelled',
         ],
         default: 'pending',
      },
      bookingDate: {
         type: Date,
         default: Date.now,
      },
      notes: {
         type: String,
         maxlength: [500, 'Notes cannot exceed 500 characters'],
      },
   },
   {
      timestamps: true,
   }
)

//* Create and export the model
const Booking = mongoose.model('Booking', bookingSchema)

export default Booking
