import { API_ENDPOINTS, fetchConfig } from '../config/api.js'

const API_URL = API_ENDPOINTS.maids

// Get all maids
export const getMaids = async () => {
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
      console.error('Error fetching maids:', error)
      throw error
   }
}

// Get single maid by ID
export const getMaidById = async (id) => {
   try {
      const response = await fetch(`${API_URL}/${id}`, {
         ...fetchConfig,
         method: 'GET',
      })
      if (!response.ok) {
         throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
   } catch (error) {
      console.error(`Error fetching maid with id ${id}:`, error)
      throw error
   }
}

// Create a new maid
export const createMaid = async (maidData) => {
   try {
      const response = await fetch(API_URL, {
         ...fetchConfig,
         method: 'POST',
         body: JSON.stringify(maidData),
      })
      if (!response.ok) {
         throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
   } catch (error) {
      console.error('Error creating maid:', error)
      throw error
   }
}

// Update a maid status specifically
export const updateMaidStatus = async (id, status) => {
   try {
      const response = await fetch(`${API_URL}/${id}`, {
         ...fetchConfig,
         method: 'PUT',
         body: JSON.stringify({ status }),
      })
      if (!response.ok) {
         throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
   } catch (error) {
      console.error(`Error updating maid status for id ${id}:`, error)
      throw error
   }
}

// Update a maid
export const updateMaid = async (id, maidData) => {
   try {
      const response = await fetch(`${API_URL}/${id}`, {
         ...fetchConfig,
         method: 'PUT',
         body: JSON.stringify(maidData),
      })
      if (!response.ok) {
         throw new Error(`HTTP error! status: ${response.status}`)
      }
      return await response.json()
   } catch (error) {
      console.error(`Error updating maid with id ${id}:`, error)
      throw error
   }
}

// Delete a maid
export const deleteMaid = async (id) => {
   try {
      const response = await fetch(`${API_URL}/${id}`, {
         ...fetchConfig,
         method: 'DELETE',
      })
      if (!response.ok) {
         throw new Error(`HTTP error! status: ${response.status}`)
      }
      return true
   } catch (error) {
      console.error(`Error deleting maid with id ${id}:`, error)
      throw error
   }
}
