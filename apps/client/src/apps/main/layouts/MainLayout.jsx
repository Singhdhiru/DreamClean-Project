import React from "react";
import { Outlet } from "react-router-dom";

import FloatingContactButtons from "../../../components/FloatingContactButtons";
import Footer from "../../../components/Footer";

const MainLayout = () => {
  return (
    <div className="bg-white transition-colors duration-200 dark:bg-gray-900">
      {/* Main site content */}
      <Outlet />
      {/* Footer only appears on main site, not admin */}
      <Footer />
      {/* WhatsApp + Call buttons on every page */}
      <FloatingContactButtons />
    </div>
  );
};

export default MainLayout;
