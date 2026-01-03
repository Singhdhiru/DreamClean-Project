import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AdminLayout from './layouts/AdminLayout'
import AdminLogin from './components/AdminLogin'
import AdminDashboard from './components/AdminDashboard'

const AdminApp = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route path="login" element={<AdminLogin />} />
        <Route path="dashboard" element={<AdminDashboard />} />
      </Route>
    </Routes>
  )
}

export default AdminApp