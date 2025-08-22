import React, { useEffect, useRef, useState } from 'react';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Hi! I'm your SecondServe assistant. I can help you with information about available food, pickup times, and how our platform works. What would you like to know?",
            sender: 'bot'
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const getBotResponse = (message) => {
        const lowerMessage = message.toLowerCase();

        if (lowerMessage.includes('food') && lowerMessage.includes('available')) {
            return 'We currently have 6 food listings available! This includes packaged items like sealed sandwiches and baked goods, plus fresh meals like hot prepared dishes and salads. You can view all available food on our Order page.';
        } else if (lowerMessage.includes('pickup') || lowerMessage.includes('time')) {
            return 'Pickup times vary by location: Fresh foods typically need pickup within 2-6 hours, while packaged items have more flexible timing. Each listing shows specific pickup windows - usually between 5:00 PM - 10:30 PM.';
        } else if (lowerMessage.includes('register') || lowerMessage.includes('sign up')) {
            return 'Food parlours can register on our Register page, while NGOs, volunteers, and hostels can sign up through our Sign In page. Registration is free and takes just a few minutes!';
        } else if (lowerMessage.includes('packaged') || lowerMessage.includes('fresh')) {
            return 'We have two main categories: 📦 Packaged foods (sealed items, canned goods, baked goods in packaging) and 🍽️ Fresh/Non-packaged foods (hot meals, salads, prepared dishes). You can filter by category on the Order page.';
        } else if (lowerMessage.includes('location') || lowerMessage.includes('where')) {
            return "Our partner locations include Green Cafe Downtown, Spice Garden Restaurant, Sweet Dreams Bakery, Fresh Bowl Bistro, Corner Market, and Mario's Pizzeria. Each food listing shows the specific pickup location.";
        } else if (lowerMessage.includes('how') && lowerMessage.includes('work')) {
            return "It's simple! 1) Food parlours register and list surplus food 2) NGOs/volunteers/hostels sign in and browse available food 3) Place orders for needed items 4) Pick up food at designated times. Everything is coordinated through our platform!";
        } else if (lowerMessage.includes('cost') || lowerMessage.includes('price') || lowerMessage.includes('free')) {
            return 'All food redistribution through SecondServe is completely free! Our mission is to connect surplus food with those who need it most, reducing waste while helping communities.';
        } else if (lowerMessage.includes('contact') || lowerMessage.includes('help')) {
            return 'You can reach us at info@secondserve.org or call +1 (555) 123-FOOD. Our team is here to help with any questions about food availability, pickup procedures, or platform usage!';
        } else {
            return 'I can help you with information about available food, pickup times, registration process, food categories, locations, and how SecondServe works. What specific information would you like to know?';
        }
    };

    const sendMessage = () => {
        if (!inputValue.trim()) return;

        const userMessage = {
            id: Date.now(),
            text: inputValue,
            sender: 'user'
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        setTimeout(() => {
            const botResponse = {
                id: Date.now() + 1,
                text: getBotResponse(userMessage.text),
                sender: 'bot'
            };
            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1500);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="bg-green-600 text-white p-4 rounded-full shadow-lg cursor-pointer hover:bg-green-700 transition-colors"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
            </div>

            {isOpen && (
                <div className="absolute bottom-16 right-0 w-80 bg-white rounded-lg shadow-2xl border">
                    <div className="bg-green-600 text-white p-4 rounded-t-lg">
                        <div className="flex justify-between items-center">
                            <h3 className="font-semibold">🤖 SecondServe Assistant</h3>
                            <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="h-64 overflow-y-auto p-4 space-y-3">
                        {messages.map((message) => (
                            <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`p-2 rounded-lg max-w-xs ${
                                    message.sender === 'user' ? 'bg-green-600 text-white' : 'bg-green-100 text-green-800'
                                }`}>
                                    <p className="text-sm">{message.text}</p>
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-gray-200 p-2 rounded-lg">
                                    <div className="flex space-x-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="p-4 border-t">
                        <div className="flex space-x-2">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Ask me anything..."
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                            />
                            <button onClick={sendMessage} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Chatbot;

 