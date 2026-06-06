import React from "react";

const StatsCard = ({ title, value, icon, color, trend }) => {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    green:
      "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400",
    purple:
      "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
    orange:
      "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
  };

  return (
    <div className="min-w-0 rounded-lg border border-gray-100 bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-5 dark:border-gray-700 dark:bg-gray-800">
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {title}
          </p>
          <h3 className="mt-1 truncate text-2xl font-bold text-gray-900 dark:text-white">
            {value}
          </h3>
          {trend && (
            <p
              className={`mt-1 text-xs font-medium leading-5 ${trend > 0 ? "text-green-600" : "text-red-600"}`}
            >
              {trend > 0 ? "+" : ""}
              {trend}% from last month
            </p>
          )}
        </div>
        <div
          className={`shrink-0 rounded-lg p-2.5 ${colorClasses[color] || colorClasses.blue}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
