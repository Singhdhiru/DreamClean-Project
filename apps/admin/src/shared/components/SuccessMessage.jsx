import React from "react";

const SuccessMessage = ({ message, className = "" }) => {
  if (!message) return null;

  return (
    <div
      className={`rounded-2xl border border-green-200/50 bg-gradient-to-r from-green-50 to-emerald-50 p-4 dark:border-green-700/50 dark:from-green-900/30 dark:to-emerald-900/30 ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-800">
          <svg
            className="h-4 w-4 text-green-600 dark:text-green-400"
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
        </div>
        <p className="text-sm font-medium text-green-800 dark:text-green-200">
          {message}
        </p>
      </div>
    </div>
  );
};

export default SuccessMessage;
