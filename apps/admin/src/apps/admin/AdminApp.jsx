import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { ROUTES } from "../../shared/constants";
import AdminDashboard from "./components/AdminDashboard";
import AdminLogin from "./components/AdminLogin";
import BookingsList from "./components/BookingsList";
import EnquiriesList from "./components/EnquiriesList";
import GalleryManager from "./components/GalleryManager";
import MaidsList from "./components/MaidsList";
import PagesEditor from "./components/PagesEditor";
import ServicesManager from "./components/ServicesManager";
import StoryEditor from "./components/StoryEditor";
import AdminLayout from "./layouts/AdminLayout";

const AdminApp = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<Navigate to={ROUTES.ADMIN.LOGIN} replace />} />
        <Route path="login" element={<AdminLogin />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="maids" element={<MaidsList />} />
        <Route path="bookings" element={<BookingsList />} />
        <Route path="enquiries" element={<EnquiriesList />} />
        <Route path="photos" element={<GalleryManager />} />
        <Route path="services" element={<ServicesManager />} />
        <Route path="our-story" element={<StoryEditor />} />
        <Route path="pages" element={<PagesEditor />} />
      </Route>
    </Routes>
  );
};

export default AdminApp;
