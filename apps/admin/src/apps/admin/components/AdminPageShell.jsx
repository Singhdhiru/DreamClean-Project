import Sidebar from "./Sidebar";

/** Sidebar, page header and padded content area shared by admin pages. */
export default function AdminPageShell({
  title,
  description,
  actions,
  children,
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />

      <main className="min-h-screen pb-28 lg:pb-0 lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="flex min-h-20 flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="min-w-0">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                {title}
              </h2>
              {description && (
                <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">
                  {description}
                </p>
              )}
            </div>
            {actions && (
              <div className="flex flex-wrap items-center gap-2">{actions}</div>
            )}
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
