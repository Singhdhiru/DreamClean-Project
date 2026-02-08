import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useSocket } from "../../../context/SocketContext";
import { bookingsAPI, maidsAPI } from "../../../shared/api";
import { LoadingSpinner } from "../../../shared/components";
import { ROUTES } from "../../../shared/constants";
import { formatDate } from "../../../shared/utils";
import { useAdmin } from "../context/AdminContext";
import Sidebar from "./Sidebar";
import StatsCard from "./StatsCard";

const AdminDashboard = () => {
  const { admin, isAuthenticated, loading } = useAdmin();
  const navigate = useNavigate();
  const socket = useSocket();
  const [stats, setStats] = useState({
    totalMaids: 0,
    totalBookings: 0,
    todayBookings: 0,
    recentBookings: [],
  });
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [apiError, setApiError] = useState(null);
  
  // Notification state
  const [notification, setNotification] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);

  // Redirect if not authenticated (only after loading is complete)
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate(ROUTES.ADMIN.LOGIN, { replace: true });
    }
  }, [isAuthenticated, loading, navigate]);

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setDashboardLoading(true);
        setApiError(null);

        // Fetch maids and bookings data
        const [maidsResponse, bookingsResponse] = await Promise.all([
          maidsAPI.getAll(),
          bookingsAPI.getAll(),
        ]);

        const allBookings = bookingsResponse.data || [];
        
        // Filter today's bookings
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayBookings = allBookings.filter((booking) => {
          const bookingDate = new Date(booking.createdAt || booking.bookingDate);
          bookingDate.setHours(0, 0, 0, 0);
          return bookingDate.getTime() === today.getTime();
        });

        setStats({
          totalMaids: maidsResponse.data?.length || 0,
          totalBookings: allBookings.length || 0,
          todayBookings: todayBookings.length,
          recentBookings: todayBookings.slice(0, 5) || [],
        });
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setApiError("Failed to fetch dashboard data. Please try again later.");
      } finally {
        setDashboardLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchDashboardData();
    }
  }, [isAuthenticated]);

  // Socket.io for real-time new booking notifications
  useEffect(() => {
    if (socket) {
      // Listen for new bookings
      socket.on("new_booking", (newBooking) => {
        console.log("New booking received on dashboard:", newBooking);

        // Check if booking is from today
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const bookingDate = new Date(newBooking.createdAt || newBooking.bookingDate);
        bookingDate.setHours(0, 0, 0, 0);
        const isToday = bookingDate.getTime() === today.getTime();

        // Update stats
        setStats((prevStats) => ({
          ...prevStats,
          totalBookings: prevStats.totalBookings + 1,
          todayBookings: isToday ? prevStats.todayBookings + 1 : prevStats.todayBookings,
          recentBookings: isToday 
            ? [newBooking, ...prevStats.recentBookings].slice(0, 5)
            : prevStats.recentBookings,
        }));

        // Add to notifications list
        const customerName = newBooking.customerDetails?.name || newBooking.customerName || "Unknown Customer";
        const service = newBooking.services?.[0]?.name || newBooking.serviceType || "Service";
        
        const newNotification = {
          id: Date.now(),
          type: 'booking',
          emoji: '📅',
          title: 'New Booking',
          message: `${customerName} booked ${service}`,
          time: new Date(),
          read: false,
        };

        setNotifications((prev) => [newNotification, ...prev].slice(0, 20)); // Keep last 20
        setUnreadCount((prev) => prev + 1);

        // Show notification only for today's bookings
        if (isToday) {
          showNotification(newBooking);
          playNotificationSound();
        }
      });

      // Listen for new maid registrations
      socket.on("new_maid_registration", (newMaid) => {
        console.log("New maid registered on dashboard:", newMaid);

        // Update stats
        setStats((prevStats) => ({
          ...prevStats,
          totalMaids: prevStats.totalMaids + 1,
        }));

        // Add to notifications list
        const maidName = newMaid.name || "Unknown Maid";
        
        const newNotification = {
          id: Date.now(),
          type: 'maid',
          emoji: '👤',
          title: 'New Maid Registration',
          message: `${maidName} registered as a maid`,
          time: new Date(),
          read: false,
        };

        setNotifications((prev) => [newNotification, ...prev].slice(0, 20));
        setUnreadCount((prev) => prev + 1);

        // Show notification banner
        setNotification({
          message: `${maidName} registered as a maid`,
          type: 'maid',
        });

        // Auto-hide notification after 5 seconds
        setTimeout(() => {
          setNotification(null);
        }, 5000);

        playNotificationSound();

        // Browser notification
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("New Maid Registration! 👤", {
            body: `${maidName} registered as a maid`,
            icon: "/favicon.svg",
            badge: "/favicon.svg",
          });
        }
      });

      return () => {
        socket.off("new_booking");
        socket.off("new_maid_registration");
      };
    }
  }, [socket]);

  const showNotification = (booking) => {
    const customerName = booking.customerDetails?.name || booking.customerName || "Unknown Customer";
    const service = booking.services?.[0]?.name || booking.serviceType || "Service";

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
      new Notification("New Booking Today! 🎉", {
        body: `${customerName} booked ${service}`,
        icon: "/favicon.svg",
        badge: "/favicon.svg",
      });
    }
  };

  const playNotificationSound = () => {
    // Create a simple notification sound
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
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
    } catch (error) {
      console.error("Error playing notification sound:", error);
    }
  };

  // Request notification permission on mount
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  const dismissNotification = () => {
    setNotification(null);
  };

  const toggleNotificationDropdown = () => {
    setShowNotificationDropdown(!showNotificationDropdown);
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setUnreadCount(0);
    setShowNotificationDropdown(false);
  };

  const getTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - date) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">
            Checking authentication...
          </p>
        </div>
      </div>
    );
  }

  // If not authenticated and not loading, redirect to login
  if (!loading && !isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />

      {/* Main Content */}
      <main className="min-h-screen transition-all duration-300 lg:pl-64">
        {/* Notification Banner */}
        {notification && (
          <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
            <div className={`flex max-w-md items-start gap-4 rounded-2xl border p-4 shadow-2xl ${
              notification.type === 'maid'
                ? 'border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 dark:border-blue-800 dark:from-blue-900/30 dark:to-indigo-900/30'
                : 'border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 dark:border-green-800 dark:from-green-900/30 dark:to-emerald-900/30'
            }`}>
              <div className="flex-shrink-0">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full text-2xl animate-bounce ${
                  notification.type === 'maid'
                    ? 'bg-blue-500'
                    : 'bg-green-500'
                }`}>
                  {notification.type === 'maid' ? '👤' : '🎉'}
                </div>
              </div>
              <div className="flex-1">
                <h3 className={`font-bold ${
                  notification.type === 'maid'
                    ? 'text-blue-900 dark:text-blue-100'
                    : 'text-green-900 dark:text-green-100'
                }`}>
                  {notification.type === 'maid' ? 'New Maid Registration!' : 'New Booking Today!'}
                </h3>
                <p className={`mt-1 text-sm ${
                  notification.type === 'maid'
                    ? 'text-blue-800 dark:text-blue-200'
                    : 'text-green-800 dark:text-green-200'
                }`}>
                  {notification.message}
                </p>
                <p className={`mt-2 text-xs ${
                  notification.type === 'maid'
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-green-600 dark:text-green-400'
                }`}>
                  Just now
                </p>
              </div>
              <button
                onClick={dismissNotification}
                className={`flex-shrink-0 transition-colors ${
                  notification.type === 'maid'
                    ? 'text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200'
                    : 'text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-200'
                }`}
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

        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                Dashboard Overview
              </h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Welcome back, {admin?.email?.split('@')[0]}!
              </p>
            </div>
            <div className="flex items-center gap-4">
              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={toggleNotificationDropdown}
                  className="relative rounded-full p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>
                  {unreadCount > 0 && (
                    <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white animate-pulse">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </button>

                {/* Notification Dropdown */}
                {showNotificationDropdown && (
                  <>
                    {/* Backdrop */}
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setShowNotificationDropdown(false)}
                    />
                    
                    {/* Dropdown */}
                    <div className="absolute right-0 top-full z-40 mt-2 w-96 max-w-[calc(100vw-2rem)] rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-800">
                      {/* Header */}
                      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-700">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          Notifications
                        </h3>
                        <div className="flex items-center gap-2">
                          {unreadCount > 0 && (
                            <button
                              onClick={markAllAsRead}
                              className="text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                            >
                              Mark all read
                            </button>
                          )}
                          {notifications.length > 0 && (
                            <button
                              onClick={clearAllNotifications}
                              className="text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                            >
                              Clear all
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Notifications List */}
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.length > 0 ? (
                          notifications.map((notif) => (
                            <div
                              key={notif.id}
                              className={`border-b border-gray-100 px-4 py-3 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700/50 ${
                                !notif.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <div className="flex-shrink-0">
                                  <div className={`flex h-10 w-10 items-center justify-center rounded-full text-2xl ${
                                    notif.type === 'booking'
                                      ? 'bg-green-100 dark:bg-green-900/30'
                                      : 'bg-blue-100 dark:bg-blue-900/30'
                                  }`}>
                                    {notif.emoji}
                                  </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                    {notif.title}
                                  </p>
                                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                    {notif.message}
                                  </p>
                                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-500">
                                    {getTimeAgo(notif.time)}
                                  </p>
                                </div>
                                {!notif.read && (
                                  <div className="flex-shrink-0">
                                    <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="px-4 py-12 text-center">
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
                                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                              />
                            </svg>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              No notifications yet
                            </p>
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                              You'll see new bookings and maid registrations here
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="hidden text-right sm:block">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {admin?.email}
                </p>
                <p className="text-xs text-gray-500 capitalize dark:text-gray-400">
                  {admin?.role}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-lg font-bold text-white shadow-md">
                {admin?.email?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        <div className="space-y-8 p-4 sm:p-6 lg:p-8">
          {apiError && (
            <div
              className="mb-4 rounded-lg bg-red-100 p-4 text-sm text-red-700 dark:bg-red-200 dark:text-red-800"
              role="alert"
            >
              <span className="font-medium">Error:</span> {apiError}
            </div>
          )}
          {dashboardLoading ? (
            <div className="flex h-64 items-center justify-center">
              <LoadingSpinner size="lg" />
            </div>
          ) : (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                  title="Total Maids"
                  value={stats.totalMaids}
                  icon={
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  }
                  color="blue"
                />
                <StatsCard
                  title="Total Bookings"
                  value={stats.totalBookings}
                  icon={
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  }
                  color="green"
                />
                <StatsCard
                  title="Today's Bookings"
                  value={stats.todayBookings}
                  icon={
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  }
                  color="orange"
                  badge="Today"
                />
                <StatsCard
                  title="Active Maids"
                  value={stats.totalMaids}
                  icon={
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  }
                  color="purple"
                />
              </div>

              {/* Recent Bookings Section */}
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
                <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5 dark:border-gray-700">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      Today's Bookings
                    </h3>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                      {stats.todayBookings} booking{stats.todayBookings !== 1 ? 's' : ''} received today
                    </p>
                  </div>
                  <button 
                    onClick={() => navigate('/admin/bookings')}
                    className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    View All
                  </button>
                </div>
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
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-800">
                      {stats.recentBookings.length > 0 ? (
                        stats.recentBookings.map((booking, index) => (
                          <tr
                            key={booking._id || index}
                            className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/50"
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 text-sm font-medium text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
                                  {(booking.customerDetails?.name || booking.customerName)?.charAt(0) || "U"}
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                                    {booking.customerDetails?.name || booking.customerName || "N/A"}
                                  </div>
                                  <div className="text-sm text-gray-500 dark:text-gray-400">
                                    {booking.customerDetails?.email || booking.email || "No email"}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">
                                {booking.services?.[0]?.name || booking.serviceType || "N/A"}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                {booking.services?.length > 1 ? `+${booking.services.length - 1} more` : 'Standard Plan'}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">
                                {booking.bookingDate || booking.date
                                  ? formatDate(booking.bookingDate || booking.date)
                                  : "Today"}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                {new Date(booking.createdAt).toLocaleTimeString('en-US', { 
                                  hour: '2-digit', 
                                  minute: '2-digit' 
                                })}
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
                                        : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                                }`}
                              >
                                {booking.status || "pending"}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right text-sm font-medium whitespace-nowrap">
                              <button 
                                onClick={() => navigate('/admin/bookings')}
                                className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                              >
                                View
                              </button>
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
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                            <p className="text-lg font-medium text-gray-900 dark:text-white">
                              No bookings today
                            </p>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                              New bookings will appear here automatically
                            </p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
