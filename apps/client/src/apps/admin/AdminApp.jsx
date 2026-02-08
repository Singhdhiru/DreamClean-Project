import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { ROUTES } from "../../shared/constants";
import AdminDashboard from "./components/AdminDashboard";
import AdminLogin from "./components/AdminLogin";
import BookingsList from "./components/BookingsList";
import MaidsList from "./components/MaidsList";
import Settings from "./components/Settings";
import AdminLayout from "./layouts/AdminLayout";

const AdminApp = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<Navigate to="login" replace />} />
        <Route path="login" element={<AdminLogin />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="maids" element={<MaidsList />} />
        <Route path="bookings" element={<BookingsList />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
};

export default AdminApp;
