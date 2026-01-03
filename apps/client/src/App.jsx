import React from 'react'
import { Routes, Route } from 'react-router-dom'

// Apps
import { MainApp } from './apps/main'

function App() {
   return (
      <Routes>
         {/* Main App Routes */}
         <Route path="/*" element={<MainApp />} />
      </Routes>
   )
}

export default App
