import { API_ENDPOINTS, fetchConfig } from '../config/api.js'

const API_URL = API_ENDPOINTS.clients

// Get all clients
export const getClients = async () => {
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
      console.error('Error fetching clients:', error)
      throw error
   }
}

// Get single client by ID
export const getClientById = async (id) => {
   try {
      const response = await fetch(`${API_URL}/${id}`)
      if (!response.ok) {
         throw new Error('Failed to fetch client')
      }
      return await response.json()
   } catch (error) {
      console.error(`Error fetching client with id ${id}:`, error)
      throw error
   }
}

// Create a new client
export const createClient = async (clientData) => {
   try {
      const response = await fetch(API_URL, {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
         },
         body: JSON.stringify(clientData),
      })
      if (!response.ok) {
         throw new Error('Failed to create client')
      }
      return await response.json()
   } catch (error) {
      console.error('Error creating client:', error)
      throw error
   }
}

// Update a client
export const updateClient = async (id, clientData) => {
   try {
      const response = await fetch(`${API_URL}/${id}`, {
         method: 'PUT',
         headers: {
            'Content-Type': 'application/json',
         },
         body: JSON.stringify(clientData),
      })
      if (!response.ok) {
         throw new Error('Failed to update client')
      }
      return await response.json()
   } catch (error) {
      console.error(`Error updating client with id ${id}:`, error)
      throw error
   }
}

// Delete a client
export const deleteClient = async (id) => {
   try {
      const response = await fetch(`${API_URL}/${id}`, {
         method: 'DELETE',
      })
      if (!response.ok) {
         throw new Error('Failed to delete client')
      }
      return true
   } catch (error) {
      console.error(`Error deleting client with id ${id}:`, error)
      throw error
   }
}
