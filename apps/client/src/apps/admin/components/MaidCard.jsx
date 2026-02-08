import React from "react";

import { formatDate } from "../../../shared/utils";

const MaidCard = ({ maid, onStatusUpdate }) => {
  const getStatusClasses = (status) => {
    switch (status) {
      case "approved":
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      case "pending":
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
    }
  };

  return (
    <div className="flex flex-col rounded-lg bg-white p-6 shadow-md transition-shadow duration-200 hover:shadow-lg dark:bg-gray-800">
      <div className="mb-4 flex items-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
          {maid.name?.charAt(0) || "U"}
        </div>
        <div className="ml-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {maid.name}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Joined: {formatDate(maid.createdAt)}
          </p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          <span className="font-medium">Phone:</span> {maid.phone}
        </p>
        <p className="text-sm text-gray-700 dark:text-gray-300">
          <span className="font-medium">Email:</span> {maid.email}
        </p>
        {maid.locality && (
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-medium">📍 Location:</span> {maid.locality}
            {maid.pincode && ` (${maid.pincode})`}
          </p>
        )}
      </div>

      <div className="mb-4">
        <p className="mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
          Services:
        </p>
        <div className="flex flex-wrap gap-1">
          {maid.services?.map((service, idx) => (
            <span
              key={idx}
              className="inline-flex items-center rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-800 dark:bg-gray-700 dark:text-gray-300"
            >
              {service.name || service}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${getStatusClasses(maid.status)}`}
        >
          {maid.status}
        </span>
        <select
          value={maid.status}
          onChange={(e) => onStatusUpdate(maid._id, e.target.value)}
          className="focus:ring-opacity-50 ml-2 rounded-md border-gray-300 text-sm shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        >
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="active">Active</option>
        </select>
      </div>

      <div className="mt-auto flex justify-end gap-2">
        {maid.status === "pending" && (
          <>
            <button
              onClick={() => onStatusUpdate(maid._id, "approved")}
              className="text-sm font-medium text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
            >
              Approve
            </button>
            <button
              onClick={() => onStatusUpdate(maid._id, "rejected")}
              className="text-sm font-medium text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
            >
              Reject
            </button>
          </>
        )}
        {maid.status === "approved" && (
          <button
            onClick={() => onStatusUpdate(maid._id, "active")}
            className="text-sm font-medium text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Mark Active
          </button>
        )}
        {maid.status === "active" && (
          <button
            onClick={() => onStatusUpdate(maid._id, "approved")}
            className="text-sm font-medium text-yellow-600 hover:text-yellow-900 dark:text-yellow-400 dark:hover:text-yellow-300"
          >
            Mark Inactive
          </button>
        )}
      </div>
    </div>
  );
};

export default MaidCard;
