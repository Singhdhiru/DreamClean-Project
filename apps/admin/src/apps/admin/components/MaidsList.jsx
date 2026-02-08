import React, { useEffect, useState } from "react";

import { useSocket } from "../../../context/SocketContext";
import { maidsAPI } from "../../../shared/api";
import { LoadingSpinner } from "../../../shared/components";
import MaidCard from "./MaidCard";
import Sidebar from "./Sidebar";

// Import the new MaidCard component

const MaidsList = () => {
  const [maids, setMaids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const socket = useSocket();

  const fetchMaids = async () => {
    try {
      setLoading(true);
      const response = await maidsAPI.getAll();
      setMaids(
        Array.isArray(response.data) ? response.data : response.data.maids || []
      );
    } catch (err) {
      console.error("Error fetching maids:", err);
      setError("Failed to load maids");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMaids();
  }, []);

  useEffect(() => {
    if (socket) {
      socket.on("new_maid_registration", (newMaid) => {
        setMaids((prevMaids) => [newMaid, ...prevMaids]);
      });

      return () => {
        socket.off("new_maid_registration");
      };
    }
  }, [socket]);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await maidsAPI.update(id, { status: newStatus });
      // After successful update, update the local state to reflect the status change
      setMaids((prevMaids) =>
        prevMaids.map((maid) =>
          maid._id === id ? { ...maid, status: newStatus } : maid
        )
      );
    } catch (err) {
      console.error("Error updating maid status:", err);
      alert("Failed to update status");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />

      <main className="min-h-screen transition-all duration-300 lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Maids Management
            </h2>
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8">
          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <LoadingSpinner size="lg" />
            </div>
          ) : error ? (
            <div className="p-4 text-center text-red-600 dark:text-red-400">
              {error}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {maids.length > 0 ? (
                maids.map((maid) => (
                  <MaidCard
                    key={maid._id}
                    maid={maid}
                    onStatusUpdate={handleStatusUpdate}
                  />
                ))
              ) : (
                <div className="col-span-full rounded-lg border border-gray-200 bg-white p-8 text-center text-gray-500 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
                  No maids found
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MaidsList;
