import React, { createContext, useContext, useReducer, useEffect } from 'react'
import axios from 'axios'

const AdminContext = createContext()

// Initial state
const initialState = {
   admin: null,
   token: localStorage.getItem('adminToken'),
   isAuthenticated: false,
   loading: true, // Set to true initially to check authentication
   error: null
}

// Action types
const ADMIN_ACTIONS = {
   LOGIN_SUCCESS: 'LOGIN_SUCCESS',
   LOGIN_FAIL: 'LOGIN_FAIL',
   REGISTER_SUCCESS: 'REGISTER_SUCCESS',
   REGISTER_FAIL: 'REGISTER_FAIL',
   LOGOUT: 'LOGOUT',
   CLEAR_ERROR: 'CLEAR_ERROR',
   SET_LOADING: 'SET_LOADING'
}

// Reducer
const adminReducer = (state, action) => {
   switch (action.type) {
      case ADMIN_ACTIONS.LOGIN_SUCCESS:
      case ADMIN_ACTIONS.REGISTER_SUCCESS:
         localStorage.setItem('adminToken', action.payload.token)
         return {
            ...state,
            admin: action.payload.admin,
            token: action.payload.token,
            isAuthenticated: true,
            loading: false,
            error: null
         }

      case ADMIN_ACTIONS.LOGIN_FAIL:
      case ADMIN_ACTIONS.REGISTER_FAIL:
         localStorage.removeItem('adminToken')
         return {
            ...state,
            admin: null,
            token: null,
            isAuthenticated: false,
            loading: false,
            error: action.payload
         }

      case ADMIN_ACTIONS.LOGOUT:
         localStorage.removeItem('adminToken')
         return {
            ...state,
            admin: null,
            token: null,
            isAuthenticated: false,
            loading: false,
            error: null
         }

      case ADMIN_ACTIONS.CLEAR_ERROR:
         return {
            ...state,
            error: null
         }

      case ADMIN_ACTIONS.SET_LOADING:
         return {
            ...state,
            loading: action.payload
         }

      default:
         return state
   }
}

// API base URL
const API_BASE_URL = '/api/admin'

export const AdminProvider = ({ children }) => {
   const [state, dispatch] = useReducer(adminReducer, initialState)

   // Set up axios interceptor for token
   useEffect(() => {
      if (state.token) {
         axios.defaults.headers.common['Authorization'] = `Bearer ${state.token}`
      } else {
         delete axios.defaults.headers.common['Authorization']
      }
   }, [state.token])

   // Verify token on app load
   useEffect(() => {
      const verifyToken = async () => {
         const token = localStorage.getItem('adminToken')
         if (token) {
            try {
               dispatch({ type: ADMIN_ACTIONS.SET_LOADING, payload: true })
               
               // Set the token in axios headers
               axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
               
               const response = await axios.get(`${API_BASE_URL}/verify`)
               if (response.data.success) {
                  // Get admin profile
                  const profileResponse = await axios.get(`${API_BASE_URL}/profile`)
                  dispatch({
                     type: ADMIN_ACTIONS.LOGIN_SUCCESS,
                     payload: {
                        token: token,
                        admin: profileResponse.data.admin
                     }
                  })
               } else {
                  dispatch({ type: ADMIN_ACTIONS.LOGOUT })
               }
            } catch (error) {
               console.error('Token verification failed:', error)
               dispatch({ type: ADMIN_ACTIONS.LOGOUT })
            } finally {
               dispatch({ type: ADMIN_ACTIONS.SET_LOADING, payload: false })
            }
         } else {
            dispatch({ type: ADMIN_ACTIONS.SET_LOADING, payload: false })
         }
      }

      verifyToken()
   }, [])

   // Login function
   const login = async (email, password) => {
      try {
         dispatch({ type: ADMIN_ACTIONS.SET_LOADING, payload: true })
         
         const response = await axios.post(`${API_BASE_URL}/login`, {
            email,
            password
         })

         if (response.data.success) {
            // Set the token in axios headers immediately
            axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`
            
            dispatch({
               type: ADMIN_ACTIONS.LOGIN_SUCCESS,
               payload: response.data
            })
            return { success: true, data: response.data }
         }
      } catch (error) {
         const errorMessage = error.response?.data?.message || 'Login failed'
         dispatch({
            type: ADMIN_ACTIONS.LOGIN_FAIL,
            payload: errorMessage
         })
         return { success: false, error: errorMessage }
      }
   }

   // Register function
   const register = async (email, password) => {
      try {
         dispatch({ type: ADMIN_ACTIONS.SET_LOADING, payload: true })
         
         const response = await axios.post(`${API_BASE_URL}/register`, {
            email,
            password
         })

         if (response.data.success) {
            dispatch({
               type: ADMIN_ACTIONS.REGISTER_SUCCESS,
               payload: response.data
            })
            return { success: true }
         }
      } catch (error) {
         const errorMessage = error.response?.data?.message || 'Registration failed'
         dispatch({
            type: ADMIN_ACTIONS.REGISTER_FAIL,
            payload: errorMessage
         })
         return { success: false, error: errorMessage }
      }
   }

   // Logout function
   const logout = () => {
      dispatch({ type: ADMIN_ACTIONS.LOGOUT })
   }

   // Clear error function
   const clearError = () => {
      dispatch({ type: ADMIN_ACTIONS.CLEAR_ERROR })
   }

   const value = {
      ...state,
      login,
      register,
      logout,
      clearError
   }

   return (
      <AdminContext.Provider value={value}>
         {children}
      </AdminContext.Provider>
   )
}

// Custom hook to use admin context
export const useAdmin = () => {
   const context = useContext(AdminContext)
   if (!context) {
      throw new Error('useAdmin must be used within an AdminProvider')
   }
   return context
}