import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { adminAPI } from '../../../shared/api'
import { STORAGE_KEYS } from '../../../shared/constants'
import { getStoredToken, setStoredToken, removeStoredToken } from '../../../shared/utils'

const AdminContext = createContext()

// Initial state
const initialState = {
   admin: null,
   token: getStoredToken(STORAGE_KEYS.ADMIN_TOKEN),
   isAuthenticated: false,
   loading: true,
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
         setStoredToken(action.payload.token, STORAGE_KEYS.ADMIN_TOKEN)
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
         removeStoredToken(STORAGE_KEYS.ADMIN_TOKEN)
         return {
            ...state,
            admin: null,
            token: null,
            isAuthenticated: false,
            loading: false,
            error: action.payload
         }

      case ADMIN_ACTIONS.LOGOUT:
         removeStoredToken(STORAGE_KEYS.ADMIN_TOKEN)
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

export const AdminProvider = ({ children }) => {
   const [state, dispatch] = useReducer(adminReducer, initialState)

   // Verify token on app load
   useEffect(() => {
      const verifyToken = async () => {
         const token = getStoredToken(STORAGE_KEYS.ADMIN_TOKEN)
         if (token) {
            try {
               dispatch({ type: ADMIN_ACTIONS.SET_LOADING, payload: true })
               
               const response = await adminAPI.verify()
               if (response.data.success) {
                  const profileResponse = await adminAPI.profile()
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
         
         const response = await adminAPI.login({ email, password })

         if (response.data.success) {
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
         
         const response = await adminAPI.register({ email, password })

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