import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import HeroSection from './components/HeroSection'
import Footer from './components/Footer'
import RegisterMaid from './components/RegisterMaid'
import AboutPage from './components/AboutPage'
import ContactPage from './components/ContactPage'
import FAQPage from './components/FAQPage'

function App() {
   useEffect(() => {
      // Check for saved theme preference
      const savedTheme = localStorage.getItem('theme')
      if (savedTheme === 'dark') {
         document.documentElement.classList.add('dark')
      }
   }, [])

   return (
      <div className="bg-white dark:bg-gray-900 transition-colors duration-200">
         <Routes>
            <Route path="/" element={<HeroSection />} />
            <Route path="/register-maid" element={<RegisterMaid />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
         </Routes>
         <Footer />
      </div>
   )
}

export default App
