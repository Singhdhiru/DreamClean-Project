import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useSocket } from "../../../context/SocketContext";
import { bookingsAPI } from "../../../shared/api";
import { LoadingSpinner } from "../../../shared/components";
import { ROUTES } from "../../../shared/constants";
import { formatDate } from "../../../shared/utils";
import { useAdmin } from "../context/AdminContext";
import Sidebar from "./Sidebar";

const BookingsList = () => {
  const { isAuthenticated, loading: authLoading } = useAdmin();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const socket = useSocket();

  // Filter states
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedDateRange, setSelectedDateRange] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Notification state
  const [notification, setNotification] = useState(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate(ROUTES.ADMIN.LOGIN, { replace: true });
    }
  }, [isAuthenticated, authLoading, navigate]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await bookingsAPI.getAll();
      const bookingsData = Array.isArray(response.data)
        ? response.data
        : response.data.bookings || [];
      setBookings(bookingsData);
      setFilteredBookings(bookingsData);
    } catch (err) {
      console.error("Error fetching bookings:", err);
      setError("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  // Filter bookings based on status, date range, and search query
  useEffect(() => {
    let filtered = [...bookings];

    // Filter by status
    if (selectedStatus !== "all") {
      filtered = filtered.filter(
        (booking) => booking.status === selectedStatus
      );
    }

    // Filter by date range
    if (selectedDateRange !== "all") {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      filtered = filtered.filter((booking) => {
        const bookingDate = new Date(booking.createdAt || booking.bookingDate);

        switch (selectedDateRange) {
          case "today":
            return bookingDate >= today;
          case "week":
            const weekAgo = new Date(today);
            weekAgo.setDate(weekAgo.getDate() - 7);
            return bookingDate >= weekAgo;
          case "month":
            const monthAgo = new Date(today);
            monthAgo.setMonth(monthAgo.getMonth() - 1);
            return bookingDate >= monthAgo;
          default:
            return true;
        }
      });
    }

    // Filter by search query (customer name, email, service)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (booking) =>
          booking.customerDetails?.name?.toLowerCase().includes(query) ||
          booking.customerDetails?.email?.toLowerCase().includes(query) ||
          booking.services?.some((s) =>
            s.name?.toLowerCase().includes(query)
          ) ||
          booking.status?.toLowerCase().includes(query)
      );
    }

    setFilteredBookings(filtered);
  }, [bookings, selectedStatus, selectedDateRange, searchQuery]);

  useEffect(() => {
    fetchBookings();
  }, []);

  // Socket.io for real-time new booking notifications
  useEffect(() => {
    if (socket) {
      socket.on("new_booking", (newBooking) => {
        console.log("New booking received:", newBooking);
        
        // Add new booking to the list
        setBookings((prevBookings) => [newBooking, ...prevBookings]);

        // Show notification
        showNotification(newBooking);

        // Play notification sound (optional)
        playNotificationSound();
      });

      return () => {
        socket.off("new_booking");
      };
    }
  }, [socket]);

  const showNotification = (booking) => {
    const customerName = booking.customerDetails?.name || "Unknown Customer";
    const service = booking.services?.[0]?.name || "Service";

    setNotification({
      message: `New booking from ${customerName} for ${service}`,
      booking: booking,
    });

    // Auto-hide notification after 5 seconds
    setTimeout(() => {
      setNotification(null);
    }, 5000);

    // Browser notification (if permission granted)
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("New Booking Received! 🎉", {
        body: `${customerName} booked ${service}`,
        icon: "/favicon.svg",
        badge: "/favicon.svg",
      });
    }
  };

  const playNotificationSound = () => {
    // Create a simple notification sound
    const audioContext = new (window.AudioContext ||
      window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = "sine";

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.5
    );

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  // Request notification permission on mount
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await bookingsAPI.update(id, { status: newStatus });
      fetchBookings();
    } catch (err) {
      console.error("Error updating booking status:", err);
      alert("Failed to update status");
    }
  };

  const clearFilters = () => {
    setSelectedStatus("all");
    setSelectedDateRange("all");
    setSearchQuery("");
  };

  const dismissNotification = () => {
    setNotification(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />

      <main className="min-h-screen transition-all duration-300 lg:pl-64">
        {/* Notification Banner */}
        {notification && (
          <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
            <div className="flex max-w-md items-start gap-4 rounded-2xl border border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 p-4 shadow-2xl dark:border-green-800 dark:from-green-900/30 dark:to-emerald-900/30">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-2xl animate-bounce">
                  🎉
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-green-900 dark:text-green-100">
                  New Booking!
                </h3>
                <p className="mt-1 text-sm text-green-800 dark:text-green-200">
                  {notification.message}
                </p>
                <p className="mt-2 text-xs text-green-600 dark:text-green-400">
                  Just now
                </p>
              </div>
              <button
                onClick={dismissNotification}
                className="flex-shrink-0 text-green-600 transition-colors hover:text-green-800 dark:text-green-400 dark:hover:text-green-200"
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
            </div>
          </div>
        )}

        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                  Bookings Management
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  Total: {bookings.length} | Showing: {filteredBookings.length}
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
                placeholder="Search by customer name, email, or service..."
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
            <div className="grid gap-4 sm:grid-cols-3">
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
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              {/* Date Range Filter */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  📅 Filter by Date
                </label>
                <select
                  value={selectedDateRange}
                  onChange={(e) => setSelectedDateRange(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                >
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">Last 7 Days</option>
                  <option value="month">Last 30 Days</option>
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
            {(selectedStatus !== "all" ||
              selectedDateRange !== "all" ||
              searchQuery) && (
              <div className="flex flex-wrap gap-2">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Active Filters:
                </span>
                {selectedStatus !== "all" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                    🔖 {selectedStatus}
                    <button
                      onClick={() => setSelectedStatus("all")}
                      className="ml-1 hover:text-blue-900 dark:hover:text-blue-300"
                    >
                      ×
                    </button>
                  </span>
                )}
                {selectedDateRange !== "all" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800 dark:bg-green-900/30 dark:text-green-400">
                    📅{" "}
                    {selectedDateRange === "today"
                      ? "Today"
                      : selectedDateRange === "week"
                        ? "Last 7 Days"
                        : "Last 30 Days"}
                    <button
                      onClick={() => setSelectedDateRange("all")}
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
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-700/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
                        Customer
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
                        Service
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
                        Status
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-800">
                    {filteredBookings.length > 0 ? (
                      filteredBookings.map((booking) => (
                        <tr
                          key={booking._id}
                          className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/50"
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
                                {booking.customerDetails?.name?.charAt(0) ||
                                  "U"}
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900 dark:text-white">
                                  {booking.customerDetails?.name}
                                </div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                  {booking.customerDetails?.email}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900 dark:text-white">
                              {booking.services?.map((s) => s.name).join(", ")}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900 dark:text-white">
                              {booking.bookingDate
                                ? formatDate(booking.bookingDate)
                                : "N/A"}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                booking.status === "confirmed"
                                  ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                  : booking.status === "pending"
                                    ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                                    : booking.status === "completed"
                                      ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                      : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                              }`}
                            >
                              {booking.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right text-sm font-medium whitespace-nowrap">
                            <select
                              value={booking.status}
                              onChange={(e) =>
                                handleStatusUpdate(booking._id, e.target.value)
                              }
                              className="focus:ring-opacity-50 ml-2 rounded-md border-gray-300 text-sm shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirm</option>
                              <option value="completed">Complete</option>
                              <option value="cancelled">Cancel</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="5"
                          className="px-6 py-12 text-center"
                        >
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
                              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                            />
                          </svg>
                          <p className="text-lg font-medium text-gray-900 dark:text-white">
                            No bookings found
                          </p>
                          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                            Try adjusting your filters or search query
                          </p>
                          {(selectedStatus !== "all" ||
                            selectedDateRange !== "all" ||
                            searchQuery) && (
                            <button
                              onClick={clearFilters}
                              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                            >
                              Clear All Filters
                            </button>
                          )}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default BookingsList;
