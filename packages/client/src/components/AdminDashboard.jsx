import React, { useState, useEffect } from 'react'
import { useAdmin } from '../context/AdminContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const AdminDashboard = () => {
   const { admin, logout, isAuthenticated, loading } = useAdmin()
   const navigate = useNavigate()
   const [stats, setStats] = useState({
      totalMaids: 0,
      totalBookings: 0,
      recentBookings: []
   })
   const [dashboardLoading, setDashboardLoading] = useState(true)

   // Redirect if not authenticated
   useEffect(() => {
      if (!loading && !isAuthenticated) {
         navigate('/admin/login', { replace: true })
      }
   }, [isAuthenticated, loading, navigate])

   // Fetch dashboard data
   useEffect(() => {
      const fetchDashboardData = async () => {
         try {
            setDashboardLoading(true)
            
            // Fetch maids count
            const maidsResponse = await axios.get('/api/maids')
            
            // Fetch bookings count
            const bookingsResponse = await axios.get('/api/bookings')
            
            setStats({
               totalMaids: maidsResponse.data.maids?.length || 0,
               totalBookings: bookingsResponse.data.bookings?.length || 0,
               recentBookings: bookingsResponse.data.bookings?.slice(0, 5) || []
            })
         } catch (error) {
            console.error('Error fetching dashboard data:', error)
         } finally {
            setDashboardLoading(false)
         }
      }

      if (isAuthenticated) {
         fetchDashboardData()
      }
   }, [isAuthenticated])

   const handleLogout = () => {
      logout()
      navigate('/')
   }

   // Show loading while checking authentication
   if (loading) {
      return (
         <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
               <p className="text-gray-600">Checking authentication...</p>
            </div>
         </div>
      )
   }

   // If not authenticated and not loading, redirect to login
   if (!loading && !isAuthenticated) {
      navigate('/admin/login', { replace: true })
      return null
   }

   return (
      <div className="min-h-screen bg-gray-50">
         {/* Header */}
         <header className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex justify-between items-center h-16">
                  <div className="flex items-center">
                     <h1 className="text-2xl font-bold text-gray-900">
                        Heir-Maids Admin Dashboard
                     </h1>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                     <div className="text-sm text-gray-600">
                        Welcome, <span className="font-medium">{admin?.email}</span>
                     </div>
                     <button
                        onClick={handleLogout}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                     >
                        Logout
                     </button>
                  </div>
               </div>
            </div>
         </header>

         {/* Main Content */}
         <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {dashboardLoading ? (
               <div className="flex items-center justify-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
               </div>
            ) : (
               <div className="space-y-8">
                  {/* Stats Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                           <div className="p-3 rounded-full bg-blue-100">
                              <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                              </svg>
                           </div>
                           <div className="ml-4">
                              <p className="text-sm font-medium text-gray-600">Total Maids</p>
                              <p className="text-2xl font-bold text-gray-900">{stats.totalMaids}</p>
                           </div>
                        </div>
                     </div>

                     <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                           <div className="p-3 rounded-full bg-green-100">
                              <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                              </svg>
                           </div>
                           <div className="ml-4">
                              <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                              <p className="text-2xl font-bold text-gray-900">{stats.totalBookings}</p>
                           </div>
                        </div>
                     </div>

                     <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                           <div className="p-3 rounded-full bg-purple-100">
                              <svg className="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                              </svg>
                           </div>
                           <div className="ml-4">
                              <p className="text-sm font-medium text-gray-600">Admin Role</p>
                              <p className="text-2xl font-bold text-gray-900 capitalize">{admin?.role}</p>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Recent Bookings */}
                  <div className="bg-white rounded-lg shadow">
                     <div className="px-6 py-4 border-b border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900">Recent Bookings</h3>
                     </div>
                     <div className="p-6">
                        {stats.recentBookings.length > 0 ? (
                           <div className="overflow-x-auto">
                              <table className="min-w-full divide-y divide-gray-200">
                                 <thead className="bg-gray-50">
                                    <tr>
                                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                          Customer
                                       </th>
                                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                          Service
                                       </th>
                                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                          Date
                                       </th>
                                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                          Status
                                       </th>
                                    </tr>
                                 </thead>
                                 <tbody className="bg-white divide-y divide-gray-200">
                                    {stats.recentBookings.map((booking, index) => (
                                       <tr key={booking._id || index}>
                                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                             {booking.customerName || 'N/A'}
                                          </td>
                                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                             {booking.serviceType || 'N/A'}
                                          </td>
                                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                             {booking.date ? new Date(booking.date).toLocaleDateString() : 'N/A'}
                                          </td>
                                          <td className="px-6 py-4 whitespace-nowrap">
                                             <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                booking.status === 'confirmed' 
                                                   ? 'bg-green-100 text-green-800'
                                                   : booking.status === 'pending'
                                                   ? 'bg-yellow-100 text-yellow-800'
                                                   : 'bg-gray-100 text-gray-800'
                                             }`}>
                                                {booking.status || 'pending'}
                                             </span>
                                          </td>
                                       </tr>
                                    ))}
                                 </tbody>
                              </table>
                           </div>
                        ) : (
                           <div className="text-center py-8">
                              <p className="text-gray-500">No bookings found</p>
                           </div>
                        )}
                     </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-white rounded-lg shadow p-6">
                     <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                           <div className="text-blue-600 mb-2">
                              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                              </svg>
                           </div>
                           <h4 className="font-medium text-gray-900">Manage Maids</h4>
                           <p className="text-sm text-gray-500">View and manage registered maids</p>
                        </button>

                        <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                           <div className="text-green-600 mb-2">
                              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                              </svg>
                           </div>
                           <h4 className="font-medium text-gray-900">View Bookings</h4>
                           <p className="text-sm text-gray-500">Manage customer bookings</p>
                        </button>

                        <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                           <div className="text-purple-600 mb-2">
                              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                              </svg>
                           </div>
                           <h4 className="font-medium text-gray-900">Analytics</h4>
                           <p className="text-sm text-gray-500">View business analytics</p>
                        </button>

                        <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                           <div className="text-orange-600 mb-2">
                              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                           </div>
                           <h4 className="font-medium text-gray-900">Settings</h4>
                           <p className="text-sm text-gray-500">Configure system settings</p>
                        </button>
                     </div>
                  </div>
               </div>
            )}
         </main>
      </div>
   )
}

export default AdminDashboard