import React, { useState, useEffect } from 'react'
import { bookingsAPI } from '../../../shared/api'
import { LoadingSpinner } from '../../../shared/components'
import { formatDate } from '../../../shared/utils'
import Sidebar from './Sidebar'

const BookingsList = () => {
    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const fetchBookings = async () => {
        try {
            setLoading(true)
            const response = await bookingsAPI.getAll()
            // Handle both array and object response formats
            setBookings(Array.isArray(response.data) ? response.data : response.data.bookings || [])
        } catch (err) {
            console.error('Error fetching bookings:', err)
            setError('Failed to load bookings')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchBookings()
    }, [])

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await bookingsAPI.update(id, { status: newStatus })
            // Refresh list
            fetchBookings()
        } catch (err) {
            console.error('Error updating booking status:', err)
            alert('Failed to update status')
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Sidebar />

            <main className="lg:pl-64 min-h-screen transition-all duration-300">
                <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-20">
                    <div className="px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                            Bookings Management
                        </h2>
                    </div>
                </header>

                <div className="p-4 sm:p-6 lg:p-8">
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <LoadingSpinner size="lg" />
                        </div>
                    ) : error ? (
                        <div className="text-center text-red-600 dark:text-red-400 p-4">
                            {error}
                        </div>
                    ) : (
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-50 dark:bg-gray-700/50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Customer</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Service</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        {bookings.length > 0 ? (
                                            bookings.map((booking) => (
                                                <tr key={booking._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="flex items-center">
                                                            <div className="h-10 w-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 font-bold">
                                                                {booking.customerName?.charAt(0) || 'U'}
                                                            </div>
                                                            <div className="ml-4">
                                                                <div className="text-sm font-medium text-gray-900 dark:text-white">{booking.customerName}</div>
                                                                <div className="text-sm text-gray-500 dark:text-gray-400">{booking.email}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="text-sm text-gray-900 dark:text-white">{booking.serviceType}</div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="text-sm text-gray-900 dark:text-white">{booking.date ? formatDate(booking.date) : 'N/A'}</div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${booking.status === 'confirmed'
                                                                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                                                : booking.status === 'pending'
                                                                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                                    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                                                            }`}>
                                                            {booking.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                        <select
                                                            value={booking.status}
                                                            onChange={(e) => handleStatusUpdate(booking._id, e.target.value)}
                                                            className="ml-2 text-sm border-gray-300 rounded-md shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                                        >
                                                            <option value="pending">Pending</option>
                                                            <option value="confirmed">Confirm</option>
                                                            <option value="completed">Complete</option>
                                                            <option value="cancelled">Cancel</option>
                                                        </select>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="5" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                                                    No bookings found
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}

export default BookingsList
