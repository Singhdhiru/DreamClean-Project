import React from 'react'
import { Outlet } from 'react-router-dom'
import { AdminProvider } from '../admin/context/AdminContext'

const AdminLayout = () => {
   return (
      <AdminProvider>
         <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Admin-specific layout without main site footer/header */}
            <Outlet />
         </div>
      </AdminProvider>
   )
}

export default AdminLayout