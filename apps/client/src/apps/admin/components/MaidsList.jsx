import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { LOCALITIES } from "../../../config/location.js";
import { useSocket } from "../../../context/SocketContext";
import { maidsAPI } from "../../../shared/api";
import { LoadingSpinner } from "../../../shared/components";
import { ROUTES } from "../../../shared/constants";
import { useAdmin } from "../context/AdminContext";
import MaidCard from "./MaidCard";
import Sidebar from "./Sidebar";

// Import the new MaidCard component

const MaidsList = () => {
  const { isAuthenticated, loading: authLoading } = useAdmin();
  const navigate = useNavigate();
  const [maids, setMaids] = useState([]);
  const [filteredMaids, setFilteredMaids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const socket = useSocket();

  // Filter states
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate(ROUTES.ADMIN.LOGIN, { replace: true });
    }
  }, [isAuthenticated, authLoading, navigate]);

  const fetchMaids = async () => {
    try {
      setLoading(true);
      const response = await maidsAPI.getAll();
      const maidsData = Array.isArray(response.data)
        ? response.data
        : response.data.maids || [];
      setMaids(maidsData);
      setFilteredMaids(maidsData);
    } catch (err) {
      console.error("Error fetching maids:", err);
      setError("Failed to load maids");
    } finally {
      setLoading(false);
    }
  };

  // Filter maids based on location, status, and search query
  useEffect(() => {
    let filtered = [...maids];

    // Filter by location
    if (selectedLocation !== "all") {
      filtered = filtered.filter(
        (maid) => maid.locality === selectedLocation
      );
    }

    // Filter by status
    if (selectedStatus !== "all") {
      filtered = filtered.filter((maid) => maid.status === selectedStatus);
    }

    // Filter by search query (name, phone, email)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (maid) =>
          maid.name?.toLowerCase().includes(query) ||
          maid.phone?.includes(query) ||
          maid.email?.toLowerCase().includes(query)
      );
    }

    setFilteredMaids(filtered);
  }, [maids, selectedLocation, selectedStatus, searchQuery]);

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

  const clearFilters = () => {
    setSelectedLocation("all");
    setSelectedStatus("all");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />

      <main className="min-h-screen transition-all duration-300 lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                  Maids Management
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  Total: {maids.length} | Showing: {filteredMaids.length}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Filters Section */}
        <div className="border-b border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-6">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <svg
                  className="h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search by name, phone, or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 py-3 pr-4 pl-10 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>

            {/* Filter Dropdowns */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {/* Location Filter */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  📍 Filter by Location
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                >
                  <option value="all">All Locations</option>
                  {LOCALITIES.map((locality) => (
                    <option key={locality} value={locality}>
                      {locality}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status Filter */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  🔖 Filter by Status
                </label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="active">Active</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              {/* Clear Filters Button */}
              <div className="flex items-end">
                <button
                  onClick={clearFilters}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                    Clear Filters
                  </span>
                </button>
              </div>
            </div>

            {/* Active Filters Display */}
            {(selectedLocation !== "all" ||
              selectedStatus !== "all" ||
              searchQuery) && (
              <div className="flex flex-wrap gap-2">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Active Filters:
                </span>
                {selectedLocation !== "all" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                    📍 {selectedLocation}
                    <button
                      onClick={() => setSelectedLocation("all")}
                      className="ml-1 hover:text-blue-900 dark:hover:text-blue-300"
                    >
                      ×
                    </button>
                  </span>
                )}
                {selectedStatus !== "all" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800 dark:bg-green-900/30 dark:text-green-400">
                    🔖 {selectedStatus}
                    <button
                      onClick={() => setSelectedStatus("all")}
                      className="ml-1 hover:text-green-900 dark:hover:text-green-300"
                    >
                      ×
                    </button>
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-800 dark:bg-purple-900/30 dark:text-purple-400">
                    🔍 "{searchQuery}"
                    <button
                      onClick={() => setSearchQuery("")}
                      className="ml-1 hover:text-purple-900 dark:hover:text-purple-300"
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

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
              {filteredMaids.length > 0 ? (
                filteredMaids.map((maid) => (
                  <MaidCard
                    key={maid._id}
                    maid={maid}
                    onStatusUpdate={handleStatusUpdate}
                  />
                ))
              ) : (
                <div className="col-span-full rounded-lg border border-gray-200 bg-white p-8 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800">
                  <svg
                    className="mx-auto mb-4 h-12 w-12 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    No maids found
                  </p>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Try adjusting your filters or search query
                  </p>
                  <button
                    onClick={clearFilters}
                    className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Clear All Filters
                  </button>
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
