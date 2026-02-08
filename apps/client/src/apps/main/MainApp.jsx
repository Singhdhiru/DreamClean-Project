import React from "react";
import { Route, Routes } from "react-router-dom";

import AboutPage from "../../components/AboutPage";
import ContactPage from "../../components/ContactPage";
import FAQPage from "../../components/FAQPage";
// Feature components
import HeroSection from "../../components/HeroSection";
import RegisterMaid from "../../components/RegisterMaid";
import MainLayout from "./layouts/MainLayout";

const MainApp = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HeroSection />} />
        <Route path="register-maid" element={<RegisterMaid />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="faq" element={<FAQPage />} />
      </Route>
    </Routes>
  );
};

export default MainApp;
