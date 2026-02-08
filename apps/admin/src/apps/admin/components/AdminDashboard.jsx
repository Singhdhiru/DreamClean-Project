import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { bookingsAPI, maidsAPI } from "../../../shared/api";
import { LoadingSpinner } from "../../../shared/components";
import { ROUTES, STORAGE_KEYS } from "../../../shared/constants";
import { formatDate } from "../../../shared/utils";
import { getStoredToken } from "../../../shared/utils";
import { useAdmin } from "../context/AdminContext";
import Sidebar from "./Sidebar";
import StatsCard from "./StatsCard";

const AdminDashboard = () => {
  const { admin, isAuthenticated, loading } = useAdmin();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalMaids: 0,
    totalBookings: 0,
    recentBookings: [],
  });
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  // Redirect if not authenticated (only after loading is complete)
  useEffect(() => {
    // Wait longer to ensure auth state has fully propagated after login
    // Also check localStorage token as a backup
    const timer = setTimeout(() => {
      const token = getStoredToken(STORAGE_KEYS.ADMIN_TOKEN);
      if (!loading && !isAuthenticated && !token) {
        navigate(ROUTES.ADMIN.LOGIN, { replace: true });
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [isAuthenticated, loading, navigate]);

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setDashboardLoading(true);
        setApiError(null); // Clear any previous errors

        // Fetch maids and bookings data
        const [maidsResponse, bookingsResponse] = await Promise.all([
          maidsAPI.getAll(),
          bookingsAPI.getAll(),
        ]);

        setStats({
          totalMaids: maidsResponse.data?.length || 0,
          totalBookings: bookingsResponse.data?.length || 0,
          recentBookings: bookingsResponse.data?.slice(0, 5) || [],
        });
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setApiError("Failed to fetch dashboard data. Please try again later."); // Set user-friendly error message
      } finally {
        setDashboardLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchDashboardData();
    }
  }, [isAuthenticated]);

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
        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Dashboard Overview
            </h2>
            <div className="flex items-center gap-4">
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
                  trend={12}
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
                  trend={8}
                />
                <StatsCard
                  title="Pending Requests"
                  value="3" // Placeholder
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
                  trend={-2}
                />
                <StatsCard
                  title="Revenue"
                  value="₹45k" // Placeholder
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
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  }
                  color="purple"
                  trend={15}
                />
              </div>

              {/* Recent Bookings Section */}
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
                <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Recent Bookings
                  </h3>
                  <button className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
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
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                                  {booking.customerName?.charAt(0) || "U"}
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                                    {booking.customerName || "N/A"}
                                  </div>
                                  <div className="text-sm text-gray-500 dark:text-gray-400">
                                    {booking.email || "No email"}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">
                                {booking.serviceType || "N/A"}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                Standard Plan
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 dark:text-white">
                                {booking.date
                                  ? formatDate(booking.date)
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
                                      : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                                }`}
                              >
                                {booking.status || "pending"}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right text-sm font-medium whitespace-nowrap">
                              <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                                Edit
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan="5"
                            className="px-6 py-8 text-center text-gray-500 dark:text-gray-400"
                          >
                            No bookings found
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
