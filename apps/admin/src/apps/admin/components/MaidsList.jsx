import React, { useState, useEffect } from 'react'
import { maidsAPI } from '../../../shared/api'
import { LoadingSpinner } from '../../../shared/components'
import { formatDate } from '../../../shared/utils'
import Sidebar from './Sidebar'

const MaidsList = () => {
    const [maids, setMaids] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const fetchMaids = async () => {
        try {
            setLoading(true)
            const response = await maidsAPI.getAll()
            // Handle both array and object response formats
            setMaids(Array.isArray(response.data) ? response.data : response.data.maids || [])
        } catch (err) {
            console.error('Error fetching maids:', err)
            setError('Failed to load maids')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchMaids()
    }, [])

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await maidsAPI.update(id, { status: newStatus })
            // Refresh list
            fetchMaids()
        } catch (err) {
            console.error('Error updating maid status:', err)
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
                            Maids Management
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
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Contact</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Services</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        {maids.length > 0 ? (
                                            maids.map((maid) => (
                                                <tr key={maid._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="flex items-center">
                                                            <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
                                                                {maid.name?.charAt(0)}
                                                            </div>
                                                            <div className="ml-4">
                                                                <div className="text-sm font-medium text-gray-900 dark:text-white">{maid.name}</div>
                                                                <div className="text-xs text-gray-500 dark:text-gray-400">Joined {formatDate(maid.createdAt)}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="text-sm text-gray-900 dark:text-white">{maid.phone}</div>
                                                        <div className="text-sm text-gray-500 dark:text-gray-400">{maid.email}</div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex flex-wrap gap-1">
                                                            {maid.services?.map((service, idx) => (
                                                                <span key={idx} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                                                                    {service}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${maid.status === 'approved' || maid.status === 'active'
                                                                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                                                : maid.status === 'rejected'
                                                                    ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                                                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                            }`}>
                                                            {maid.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                        {maid.status === 'pending' && (
                                                            <div className="flex justify-end gap-2">
                                                                <button
                                                                    onClick={() => handleStatusUpdate(maid._id, 'approved')}
                                                                    className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                                                                >
                                                                    Approve
                                                                </button>
                                                                <button
                                                                    onClick={() => handleStatusUpdate(maid._id, 'rejected')}
                                                                    className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                                                                >
                                                                    Reject
                                                                </button>
                                                            </div>
                                                        )}
                                                        {maid.status === 'approved' && (
                                                            <button
                                                                onClick={() => handleStatusUpdate(maid._id, 'rejected')}
                                                                className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                                                            >
                                                                Deactivate
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="5" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                                                    No maids found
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

export default MaidsList
