import React, { useCallback, useEffect, useState } from "react";

import { MessageCircle, Phone, Trash2 } from "lucide-react";

import { useSocket } from "../../../context/SocketContext";
import { enquiriesAPI } from "../../../shared/api";
import { LoadingSpinner } from "../../../shared/components";
import Sidebar from "./Sidebar";

const STATUS_OPTIONS = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "closed", label: "Closed" },
];

const STATUS_STYLES = {
  new: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  contacted:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  closed: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
};

const formatDateTime = (date) =>
  new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

const headerCell =
  "px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400";

const EnquiriesList = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const socket = useSocket();

  const loadEnquiries = useCallback(
    (isCurrent = () => true) =>
      enquiriesAPI
        .getAll()
        .then((response) => {
          if (!isCurrent()) return;
          setEnquiries(Array.isArray(response.data) ? response.data : []);
          setError(null);
        })
        .catch((err) => {
          if (!isCurrent()) return;
          console.error("Error fetching enquiries:", err);
          setError("Failed to load enquiries");
        })
        .finally(() => {
          if (isCurrent()) setLoading(false);
        }),
    []
  );

  const fetchEnquiries = useCallback(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  // Initial load; ignore the response if the page was left meanwhile.
  useEffect(() => {
    let current = true;
    loadEnquiries(() => current);
    return () => {
      current = false;
    };
  }, [loadEnquiries]);

  // The socket only says "something new arrived"; details come from the
  // authenticated API so customers' numbers are never broadcast.
  useEffect(() => {
    if (!socket) return undefined;
    socket.on("new_enquiry", fetchEnquiries);
    return () => {
      socket.off("new_enquiry", fetchEnquiries);
    };
  }, [socket, fetchEnquiries]);

  const handleStatusChange = async (id, status) => {
    const previous = enquiries;
    setEnquiries((list) =>
      list.map((item) => (item._id === id ? { ...item, status } : item))
    );
    try {
      await enquiriesAPI.updateStatus(id, status);
    } catch (err) {
      console.error("Error updating enquiry status:", err);
      setEnquiries(previous);
      alert("Failed to update status");
    }
  };

  const handleDelete = async (enquiry) => {
    if (!window.confirm(`Delete the enquiry from ${enquiry.name}?`)) return;
    try {
      await enquiriesAPI.delete(enquiry._id);
      setEnquiries((list) => list.filter((item) => item._id !== enquiry._id));
    } catch (err) {
      console.error("Error deleting enquiry:", err);
      alert("Failed to delete enquiry");
    }
  };

  const newCount = enquiries.filter((item) => item.status === "new").length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />

      <main className="min-h-screen transition-all duration-300 lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Enquiries
            </h2>
            {newCount > 0 && (
              <span className="rounded-full bg-blue-600 px-3 py-1 text-sm font-semibold text-white">
                {newCount} new
              </span>
            )}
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
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-700/50">
                    <tr>
                      <th className={headerCell}>Customer</th>
                      <th className={headerCell}>Service / Area</th>
                      <th className={headerCell}>Message</th>
                      <th className={headerCell}>Received</th>
                      <th className={headerCell}>Status</th>
                      <th className={`${headerCell} text-right`}>
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-800">
                    {enquiries.length > 0 ? (
                      enquiries.map((enquiry) => (
                        <tr
                          key={enquiry._id}
                          className="align-top transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/50"
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {enquiry.name}
                            </div>
                            <div className="mt-1 flex items-center gap-3 text-sm">
                              <a
                                href={`tel:+91${enquiry.phone}`}
                                className="inline-flex items-center gap-1 text-blue-600 hover:underline dark:text-blue-400"
                              >
                                <Phone
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                {enquiry.phone}
                              </a>
                              <a
                                href={`https://wa.me/91${enquiry.phone}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`WhatsApp ${enquiry.name}`}
                                className="inline-flex items-center gap-1 text-green-600 hover:underline dark:text-green-400"
                              >
                                <MessageCircle
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                WhatsApp
                              </a>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                            <div>{enquiry.service || "—"}</div>
                            <div className="text-gray-500 dark:text-gray-400">
                              {enquiry.locality || ""}
                            </div>
                          </td>
                          <td className="max-w-xs px-6 py-4 text-sm break-words whitespace-pre-line text-gray-600 dark:text-gray-300">
                            {enquiry.message || "—"}
                          </td>
                          <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-600 dark:text-gray-300">
                            {enquiry.createdAt
                              ? formatDateTime(enquiry.createdAt)
                              : "N/A"}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <label
                              className="sr-only"
                              htmlFor={`status-${enquiry._id}`}
                            >
                              Status for {enquiry.name}
                            </label>
                            <select
                              id={`status-${enquiry._id}`}
                              value={enquiry.status}
                              onChange={(e) =>
                                handleStatusChange(enquiry._id, e.target.value)
                              }
                              className={`rounded-full border-0 px-3 py-1 text-xs font-semibold ${STATUS_STYLES[enquiry.status] || STATUS_STYLES.closed}`}
                            >
                              {STATUS_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-6 py-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => handleDelete(enquiry)}
                              aria-label={`Delete enquiry from ${enquiry.name}`}
                              className="rounded-lg p-2 text-gray-400 transition-colors hover:text-red-600 focus-visible:outline-2 focus-visible:outline-red-600 dark:hover:text-red-400"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="6"
                          className="px-6 py-8 text-center text-gray-500 dark:text-gray-400"
                        >
                          No enquiries yet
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

export default EnquiriesList;
