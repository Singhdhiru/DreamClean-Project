import React from "react";
import { Route, Routes } from "react-router-dom";

// Apps
import AdminApp from "./apps/admin/AdminApp";
import { MainApp } from "./apps/main";

function App() {
  return (
    <Routes>
      {/* Admin App Routes */}
      <Route path="/admin/*" element={<AdminApp />} />
      
      {/* Main App Routes */}
      <Route path="/*" element={<MainApp />} />
    </Routes>
  );
}

export default App;
