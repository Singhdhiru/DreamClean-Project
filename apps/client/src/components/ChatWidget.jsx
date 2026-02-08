import { useEffect, useState } from "react";

import LiveChat from "./LiveChat";

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasInteracted) {
        setShowWelcome(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [hasInteracted]);

  const handleToggleChat = () => {
    setIsOpen(!isOpen);
    setShowWelcome(false);
    setHasInteracted(true);
  };

  const handleCloseWelcome = () => {
    setShowWelcome(false);
    setHasInteracted(true);
  };

  return (
    <>
      {/* Welcome Popup */}
      {showWelcome && !isOpen && (
        <div className="fixed right-6 bottom-24 z-40 max-w-sm transform rounded-lg border bg-white p-4 shadow-lg transition-all duration-300 ease-in-out">
          <div className="mb-2 flex items-start justify-between">
            <div>
              <h4 className="text-sm font-semibold text-gray-800">
                Need help with cleaning services?
              </h4>
              <p className="mt-1 text-xs text-gray-600">
                Hi! I'm here to answer your questions about our maid services.
              </p>
            </div>
            <button
              onClick={handleCloseWelcome}
              className="ml-2 text-gray-400 hover:text-gray-600"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <button
            onClick={handleToggleChat}
            className="rounded bg-blue-600 px-3 py-1 text-xs text-white transition-colors hover:bg-blue-700"
          >
            Start Chat
          </button>
        </div>
      )}

      {/* Chat Button */}
      <button
        onClick={handleToggleChat}
        className="fixed right-6 bottom-6 z-50 rounded-full bg-blue-600 p-4 text-white shadow-lg transition-all duration-300 ease-in-out hover:scale-110 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 focus:outline-none"
        aria-label="Open chat"
      >
        {isOpen ? (
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <div className="relative">
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            {!hasInteracted && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3 animate-pulse items-center justify-center rounded-full bg-red-500 text-xs text-white">
                !
              </span>
            )}
          </div>
        )}
      </button>

      {/* Live Chat Modal */}
      <LiveChat isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

export default ChatWidget;
