import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from './layouts/AdminLayout'
import AdminLogin from './components/AdminLogin'
import AdminDashboard from './components/AdminDashboard'
import MaidsList from './components/MaidsList'
import BookingsList from './components/BookingsList'
import { ROUTES } from '../../shared/constants'

const AdminApp = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<Navigate to={ROUTES.ADMIN.LOGIN} replace />} />
        <Route path="login" element={<AdminLogin />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="maids" element={<MaidsList />} />
        <Route path="bookings" element={<BookingsList />} />
      </Route>
    </Routes>
  )
}

export default AdminApp