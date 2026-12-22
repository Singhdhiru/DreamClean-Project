import React from "react";
import { Route, Routes } from "react-router-dom";

import AboutPage from "../../components/AboutPage";
import ContactPage from "../../components/ContactPage";
import FAQPage from "../../components/FAQPage";
import GalleryPage from "../../components/GalleryPage";
// Feature components
import HeroSection from "../../components/HeroSection";
import PrivacyPolicy from "../../components/legal/PrivacyPolicy";
import TermsAndConditions from "../../components/legal/TermsAndConditions";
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
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="faq" element={<FAQPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms-and-conditions" element={<TermsAndConditions />} />
      </Route>
    </Routes>
  );
};

export default MainApp;
