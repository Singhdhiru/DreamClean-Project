import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AdminLayout from './layouts/AdminLayout'
import AdminLogin from './components/AdminLogin'
import MaidsList from './components/MaidsList'
import BookingsList from './components/BookingsList'

const AdminApp = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route path="login" element={<AdminLogin />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="maids" element={<MaidsList />} />
        <Route path="bookings" element={<BookingsList />} />
      </Route>
    </Routes>
  )
}

export default AdminApp