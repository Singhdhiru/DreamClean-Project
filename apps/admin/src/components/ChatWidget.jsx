import { useState, useEffect } from 'react'
import LiveChat from './LiveChat'

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [showWelcome, setShowWelcome] = useState(false)
    const [hasInteracted, setHasInteracted] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => {
            if (!hasInteracted) {
                setShowWelcome(true)
            }
        }, 3000)

        return () => clearTimeout(timer)
    }, [hasInteracted])

    const handleToggleChat = () => {
        setIsOpen(!isOpen)
        setShowWelcome(false)
        setHasInteracted(true)
    }

    const handleCloseWelcome = () => {
        setShowWelcome(false)
        setHasInteracted(true)
    }

    return (
        <>
            {/* Welcome Popup */}
            {showWelcome && !isOpen && (
                <div className="fixed bottom-24 right-6 bg-white rounded-lg shadow-lg p-4 max-w-sm transform transition-all duration-300 ease-in-out z-40 border">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h4 className="font-semibold text-gray-800 text-sm">Need help with cleaning services?</h4>
                            <p className="text-gray-600 text-xs mt-1">Hi! I'm here to answer your questions about our maid services.</p>
                        </div>
                        <button
                            onClick={handleCloseWelcome}
                            className="text-gray-400 hover:text-gray-600 ml-2"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <button
                        onClick={handleToggleChat}
                        className="bg-blue-600 text-white text-xs px-3 py-1 rounded hover:bg-blue-700 transition-colors"
                    >
                        Start Chat
                    </button>
                </div>
            )}

            {/* Chat Button */}
            <button
                onClick={handleToggleChat}
                className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 ease-in-out hover:scale-110 z-50 focus:outline-none focus:ring-4 focus:ring-blue-300"
                aria-label="Open chat"
            >
                {isOpen ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <div className="relative">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        {!hasInteracted && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-3 h-3 flex items-center justify-center animate-pulse">
                                !
                            </span>
                        )}
                    </div>
                )}
            </button>

            {/* Live Chat Modal */}
            <LiveChat isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    )
}

export default ChatWidget