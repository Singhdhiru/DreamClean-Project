import { Routes, Route } from 'react-router-dom'
import HeroSection from './components/HeroSection'
import Footer from './components/Footer'
import RegisterMaid from './components/RegisterMaid'
import AboutPage from './components/AboutPage'
import ContactPage from './components/ContactPage'
import FAQPage from './components/FAQPage'
import AdminLogin from './components/AdminLogin'
import AdminDashboard from './components/AdminDashboard'
import { AdminProvider } from './context/AdminContext'

function App() {
   return (
      <AdminProvider>
         <div className="bg-white dark:bg-gray-900 transition-colors duration-200">
            <Routes>
               <Route path="/" element={<HeroSection />} />
               <Route path="/register-maid" element={<RegisterMaid />} />
               <Route path="/about" element={<AboutPage />} />
               <Route path="/contact" element={<ContactPage />} />
               <Route path="/faq" element={<FAQPage />} />
               <Route path="/admin/login" element={<AdminLogin />} />
               <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Routes>
            <Footer />
         </div>
      </AdminProvider>
   )
}

export default App
