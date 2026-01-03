import React from 'react'

const ErrorMessage = ({ message, className = '' }) => {
  if (!message) return null

  return (
    <div className={`p-4 bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-900/30 dark:to-rose-900/30 rounded-2xl border border-red-200/50 dark:border-red-700/50 ${className}`}>
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center flex-shrink-0">
          <svg className="h-4 w-4 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-red-800 dark:text-red-200 text-sm font-medium">{message}</p>
      </div>
    </div>
  )
}

export default ErrorMessage