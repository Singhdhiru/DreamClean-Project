import React from "react";
import { Route, Routes } from "react-router-dom";

// Apps
import { AdminApp } from "./apps/admin";
import { SocketProvider } from "./context/SocketContext";

function App() {
  return (
    <SocketProvider>
      <Routes>
        {/* Admin App Routes */}
        <Route path="/*" element={<AdminApp />} />
      </Routes>
    </SocketProvider>
  );
}

export default App;
