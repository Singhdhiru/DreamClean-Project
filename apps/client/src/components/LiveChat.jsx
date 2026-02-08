import { useEffect, useRef, useState } from "react";

const LiveChat = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! Welcome to Heir Maids. I'm here to help you with your cleaning service needs. How can I assist you today?",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const predefinedQuestions = [
    "What cleaning services do you offer?",
    "How much does a standard cleaning cost?",
    "Do you provide cleaning supplies?",
    "How far in advance should I book?",
    "Are your cleaners insured and bonded?",
    "Can I schedule recurring cleanings?",
    "What areas do you service?",
    "How long does a typical cleaning take?",
    "Do you offer same-day cleaning services?",
    "What is your cancellation policy?",
  ];

  const botResponses = {
    "cleaning services":
      "We offer comprehensive cleaning services including regular house cleaning, deep cleaning, move-in/move-out cleaning, post-construction cleanup, and office cleaning. Each service is customized to meet your specific needs.",
    cost: "Our pricing varies based on the size of your home and type of service. Standard cleaning starts at $80 for a 1-bedroom apartment. We provide free estimates - just let us know your needs!",
    supplies:
      "Yes! We bring all necessary cleaning supplies and equipment. We use eco-friendly, professional-grade products that are safe for your family and pets.",
    booking:
      "We recommend booking at least 24-48 hours in advance for regular cleanings. For special services like deep cleaning, we suggest booking 3-5 days ahead.",
    insurance:
      "Absolutely! All our cleaners are fully insured, bonded, and background-checked for your peace of mind and security.",
    recurring:
      "Yes, we offer weekly, bi-weekly, and monthly recurring cleaning schedules. Regular customers enjoy discounted rates and priority booking.",
    "service areas":
      "We currently service the greater metropolitan area including downtown, suburbs, and surrounding neighborhoods. Please contact us to confirm service in your specific location.",
    duration:
      "Cleaning time depends on home size and service type. A standard 2-bedroom apartment typically takes 2-3 hours, while larger homes may take 4-6 hours.",
    "same day":
      "Same-day service is available based on our schedule availability. Please call us directly for same-day requests, and we'll do our best to accommodate you.",
    cancellation:
      "We offer free cancellation up to 24 hours before your scheduled service. Cancellations within 24 hours may incur a small fee.",
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    for (const [keyword, response] of Object.entries(botResponses)) {
      if (lowerMessage.includes(keyword)) {
        return response;
      }
    }

    return "Thank you for your question! For specific inquiries or to get a personalized quote, please call us at (555) 123-4567 or email us at info@heirmaids.com. Our team will be happy to assist you further!";
  };

  const handleSendMessage = (messageText = inputValue) => {
    if (!messageText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: messageText,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: generateBotResponse(messageText),
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuestionClick = (question) => {
    handleSendMessage(question);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black p-4">
      <div className="flex h-[600px] w-full max-w-md transform flex-col rounded-lg bg-white shadow-2xl transition-all duration-300 ease-in-out">
        {/* Header */}
        <div className="flex items-center justify-between rounded-t-lg bg-blue-600 p-4 text-white">
          <div>
            <h3 className="text-lg font-semibold">Heir Maids Support</h3>
            <p className="text-sm text-blue-100">We're here to help!</p>
          </div>
          <button
            onClick={onClose}
            className="text-white transition-colors hover:text-blue-200"
          >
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
          </button>
        </div>

        {/* Quick Questions */}
        <div className="border-b bg-gray-50 p-4">
          <p className="mb-2 text-sm text-gray-600">Quick questions:</p>
          <div className="flex flex-wrap gap-2">
            {predefinedQuestions.slice(0, 3).map((question, index) => (
              <button
                key={index}
                onClick={() => handleQuestionClick(question)}
                className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-600 transition-colors hover:bg-blue-200"
              >
                {question}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-3 ${
                  message.isBot
                    ? "bg-gray-100 text-gray-800"
                    : "bg-blue-600 text-white"
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p
                  className={`mt-1 text-xs ${
                    message.isBot ? "text-gray-500" : "text-blue-100"
                  }`}
                >
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="rounded-lg bg-gray-100 p-3">
                <div className="flex space-x-1">
                  <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400"></div>
                  <div
                    className="h-2 w-2 animate-bounce rounded-full bg-gray-400"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="h-2 w-2 animate-bounce rounded-full bg-gray-400"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t p-4">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim()}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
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
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveChat;
