import React from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'

// Feature components
import HeroSection from '../../components/HeroSection'
import RegisterMaid from '../../components/RegisterMaid'
import AboutPage from '../../components/AboutPage'
import ContactPage from '../../components/ContactPage'
import FAQPage from '../../components/FAQPage'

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
  )
}

export default MainApp