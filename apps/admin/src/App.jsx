import React from 'react'
import { Routes, Route } from 'react-router-dom'

// Apps
import { AdminApp } from './apps/admin'

function App() {
   return (
      <Routes>
         {/* Admin App Routes */}
         <Route path="/admin/*" element={<AdminApp />} />
      </Routes>
   )
}

export default App
