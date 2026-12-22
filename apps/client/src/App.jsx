import React, { useEffect } from "react";
import { Route, Routes } from "react-router-dom";

import { MainApp } from "./apps/main";
import { ADMIN_URL } from "./config/admin";

function AdminRedirect() {
  useEffect(() => {
    window.location.replace(ADMIN_URL);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-white text-gray-700 dark:bg-gray-900 dark:text-gray-200">
      Redirecting to admin dashboard...
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<AdminRedirect />} />
      <Route path="/*" element={<MainApp />} />
    </Routes>
  );
}

export default App;
