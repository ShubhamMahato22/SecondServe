import React, { useState } from 'react';

const FoodItem = ({ item, onOrder }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                        item.type === 'packaged'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-orange-100 text-orange-800'
                    }`}>
                        {item.type === 'packaged' ? '📦 Packaged' : '🍽️ Fresh'}
                    </span>
                    <span className="text-green-600 font-semibold">Available Now</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.name}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Quantity:</span>
                        <span className="text-sm font-medium">{item.quantity}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Pickup Time:</span>
                        <span className="text-sm font-medium">{item.pickupTime}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Location:</span>
                        <span className="text-sm font-medium">{item.location}</span>
                    </div>
                </div>
                <button
                    onClick={() => onOrder(item.name, item.location)}
                    className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                >
                    Place Order
                </button>
            </div>
        </div>
    );
};

const OrderPage = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [showOrderModal, setShowOrderModal] = useState(false);
    const [orderDetails, setOrderDetails] = useState('');

    const foodItems = [
        {
            id: 1,
            name: "Sealed Sandwiches & Wraps",
            description: "Fresh sandwiches and wraps in sealed packaging. Expires in 2 days.",
            type: "packaged",
            quantity: "25 units",
            pickupTime: "6:00 PM - 8:00 PM",
            location: "Green Cafe Downtown"
        },
        {
            id: 2,
            name: "Hot Prepared Meals",
            description: "Freshly prepared rice, curry, and vegetables. Best consumed within 4 hours.",
            type: "fresh",
            quantity: "40 servings",
            pickupTime: "7:00 PM - 9:00 PM",
            location: "Spice Garden Restaurant"
        },
        {
            id: 3,
            name: "Packaged Baked Goods",
            description: "Assorted pastries, muffins, and bread in sealed packages.",
            type: "packaged",
            quantity: "30 items",
            pickupTime: "8:00 PM - 10:00 PM",
            location: "Sweet Dreams Bakery"
        },
        {
            id: 4,
            name: "Fresh Salads & Sides",
            description: "Garden fresh salads and vegetable sides. Consume within 6 hours.",
            type: "fresh",
            quantity: "20 portions",
            pickupTime: "5:30 PM - 7:30 PM",
            location: "Fresh Bowl Bistro"
        },
        {
            id: 5,
            name: "Canned & Bottled Items",
            description: "Assorted canned goods, bottled beverages, and shelf-stable items.",
            type: "packaged",
            quantity: "50 items",
            pickupTime: "Flexible",
            location: "Corner Market"
        },
        {
            id: 6,
            name: "Pizza & Italian Dishes",
            description: "Fresh pizza slices and pasta dishes. Best consumed within 3 hours.",
            type: "fresh",
            quantity: "15 servings",
            pickupTime: "9:00 PM - 10:30 PM",
            location: "Mario's Pizzeria"
        }
    ];

    const filteredItems = activeCategory === 'all' ? foodItems : foodItems.filter(item => item.type === activeCategory);

    const handleOrder = (foodName, location) => {
        setOrderDetails(`You've ordered "${foodName}" from ${location}. Please arrive at the designated pickup time.`);
        setShowOrderModal(true);
    };

    return (
        <section className="py-16 fade-in">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800 mb-4">🛒 Available Food Orders</h2>
                    <p className="text-gray-600">Browse and order surplus food from local parlours</p>
                </div>

                <div className="flex justify-center mb-8">
                    <div className="bg-white rounded-lg p-1 shadow-md">
                        {[
                            { key: 'all', label: 'All Food' },
                            { key: 'packaged', label: 'Packaged' },
                            { key: 'fresh', label: 'Fresh/Non-Packaged' }
                        ].map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveCategory(tab.key)}
                                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                                    activeCategory === tab.key ? 'bg-green-600 text-white' : 'text-gray-600 hover:text-green-600'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredItems.map((item) => (
                        <FoodItem key={item.id} item={item} onOrder={handleOrder} />
                    ))}
                </div>
            </div>

            {showOrderModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
                    <div className="bg-white rounded-2xl p-8 max-w-md mx-4">
                        <div className="text-center">
                            <div className="text-6xl mb-4">✅</div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">Order Confirmed!</h3>
                            <p className="text-gray-600 mb-6">{orderDetails}</p>
                            <div className="bg-green-50 rounded-lg p-4 mb-6">
                                <h4 className="font-semibold text-green-800 mb-2">Next Steps:</h4>
                                <ul className="text-sm text-green-700 space-y-1">
                                    <li>• You'll receive a confirmation email</li>
                                    <li>• Arrive at the designated pickup time</li>
                                    <li>• Bring containers for fresh food items</li>
                                    <li>• Show your confirmation at pickup</li>
                                </ul>
                            </div>
                            <button
                                onClick={() => setShowOrderModal(false)}
                                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                            >
                                Got it!
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default OrderPage;

