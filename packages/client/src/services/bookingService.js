import { API_ENDPOINTS, fetchConfig } from '../config/api.js'

const API_URL = API_ENDPOINTS.bookings

// Get all bookings
export const getBookings = async () => {
   try {
      const response = await fetch(API_URL, {
         ...fetchConfig,
         method: 'GET',
      })
      if (!response.ok) {
         throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
   } catch (error) {
      console.error('Error fetching bookings:', error)
      throw error
   }
}

// Get single booking by ID
export const getBookingById = async (id) => {
   try {
      const response = await fetch(`${API_URL}/${id}`)
      if (!response.ok) {
         throw new Error('Failed to fetch booking')
      }
      return await response.json()
   } catch (error) {
      console.error(`Error fetching booking with id ${id}:`, error)
      throw error
   }
}

// Create a new booking
export const createBooking = async (bookingData) => {
   try {
      const response = await fetch(API_URL, {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
         },
         body: JSON.stringify(bookingData),
      })
      if (!response.ok) {
         const errorData = await response.json()
         throw new Error(errorData.message || 'Failed to create booking')
      }
      return await response.json()
   } catch (error) {
      console.error('Error creating booking:', error)
      throw error
   }
}

// Update booking status
export const updateBookingStatus = async (id, status, notes) => {
   try {
      const response = await fetch(`${API_URL}/${id}`, {
         method: 'PUT',
         headers: {
            'Content-Type': 'application/json',
         },
         body: JSON.stringify({ status, notes }),
      })
      if (!response.ok) {
         const errorData = await response.json()
         throw new Error(errorData.message || 'Failed to update booking')
      }
      return await response.json()
   } catch (error) {
      console.error(`Error updating booking with id ${id}:`, error)
      throw error
   }
}

// Delete a booking
export const deleteBooking = async (id) => {
   try {
      const response = await fetch(`${API_URL}/${id}`, {
         method: 'DELETE',
      })
      if (!response.ok) {
         const errorData = await response.json()
         throw new Error(errorData.message || 'Failed to delete booking')
      }
      return await response.json()
   } catch (error) {
      console.error(`Error deleting booking with id ${id}:`, error)
      throw error
   }
}
