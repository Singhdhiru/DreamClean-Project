import React, { createContext, useContext, useEffect, useMemo } from "react";

import { io } from "socket.io-client";

const SocketContext = createContext(null);

export const useSocket = () => {
  return useContext(SocketContext);
};

const SOCKET_URL = (
  import.meta.env.VITE_SOCKET_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:4000"
).replace(/\/api\/?$/, "");

export const SocketProvider = ({ children }) => {
  const socket = useMemo(() => io(SOCKET_URL), []);

  useEffect(() => {
    // Optional: Add logging to confirm connection
    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected");
    });

    return () => {
      socket.disconnect();
    };
  }, [socket]);

  return (
    <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
  );
};
