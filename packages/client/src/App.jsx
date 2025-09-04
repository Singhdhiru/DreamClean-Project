import { useEffect } from 'react';
import HeroSection from './components/HeroSection'
import Footer from './components/Footer'

function App() {
   useEffect(() => {
      // Check for saved theme preference
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark') {
         document.documentElement.classList.add('dark');
      }
   }, []);

   return (
      <div className="bg-white dark:bg-gray-900 transition-colors duration-200">
         <HeroSection />
         <Footer />
      </div>
   )
}

export default App
