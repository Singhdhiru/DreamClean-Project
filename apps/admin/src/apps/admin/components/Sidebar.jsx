import React from "react";
import { Link, useLocation } from "react-router-dom";

import { BookOpen, BriefcaseBusiness, FileText, Images } from "lucide-react";

import { ROUTES } from "../../../shared/constants";
import { useAdmin } from "../context/AdminContext";

const Sidebar = () => {
  const location = useLocation();
  const { logout } = useAdmin();

  const menuItems = [
    {
      label: "Dashboard",
      path: ROUTES.ADMIN.DASHBOARD,
      icon: (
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
            d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
          />
        </svg>
      ),
    },
    {
      label: "Maids",
      path: "/maids",
      icon: (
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
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
    {
      label: "Bookings",
      path: "/bookings",
      icon: (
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
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      label: "Enquiries",
      path: "/enquiries",
      icon: (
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
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
      ),
    },
    // Website content the client can change
    {
      label: "Photos",
      path: "/photos",
      icon: <Images className="h-5 w-5" aria-hidden="true" />,
    },
    {
      label: "Services",
      path: "/services",
      icon: <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />,
    },
    {
      label: "Our Story",
      shortLabel: "Story",
      path: "/our-story",
      icon: <BookOpen className="h-5 w-5" aria-hidden="true" />,
    },
    {
      label: "Privacy & Terms",
      shortLabel: "Legal",
      path: "/pages",
      icon: <FileText className="h-5 w-5" aria-hidden="true" />,
    },
  ];

  const handleLogout = () => {
    logout();
    // Redirect to home page (client app)
    // Redirect to home page (client app)
    window.location.href =
      import.meta.env.VITE_CLIENT_URL || "http://localhost:5173";
  };

  const renderNavItem = (item, compact = false) => {
    const isActive = location.pathname === item.path;

    return (
      <Link
        key={item.path}
        to={item.path}
        className={`group flex items-center transition-all duration-200 ${
          compact
            ? "min-w-16 flex-1 shrink-0 flex-col gap-1 rounded-lg px-2 py-2 text-[11px] font-medium"
            : "gap-3 rounded-xl px-4 py-3"
        } ${
          isActive
            ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700/50 dark:hover:text-gray-200"
        }`}
      >
        <span
          className={`shrink-0 transition-colors duration-200 ${isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300"}`}
        >
          {item.icon}
        </span>
        <span className={compact ? "truncate" : "font-medium"}>
          {compact ? (item.shortLabel ?? item.label) : item.label}
        </span>
      </Link>
    );
  };

  return (
    <>
      <aside className="fixed top-0 left-0 z-30 hidden min-h-screen w-64 flex-col border-r border-gray-200 bg-white lg:flex dark:border-gray-700 dark:bg-gray-800">
        <div className="flex h-20 items-center justify-center border-b border-gray-200 px-4 dark:border-gray-700">
          <h1 className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-xl font-bold text-transparent">
            Heir-Maids Admin
          </h1>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
          {menuItems.map((item) => renderNavItem(item))}
        </nav>

        <div className="border-t border-gray-200 p-4 dark:border-gray-700">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-600 transition-colors duration-200 hover:bg-red-50 dark:hover:bg-red-900/20"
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
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      <nav className="fixed right-0 bottom-0 left-0 z-40 border-t border-gray-200 bg-white/95 px-2 py-2 shadow-2xl backdrop-blur lg:hidden dark:border-gray-700 dark:bg-gray-800/95">
        {/* Scrolls sideways on narrow phones, where not every item fits. */}
        <div className="mx-auto flex max-w-2xl [scrollbar-width:none] items-center gap-1 overflow-x-auto [&::-webkit-scrollbar]:hidden">
          {menuItems.map((item) => renderNavItem(item, true))}
          <button
            onClick={handleLogout}
            className="flex min-w-16 flex-1 shrink-0 flex-col items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <svg
              className="h-5 w-5 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            <span className="truncate">Logout</span>
          </button>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;
