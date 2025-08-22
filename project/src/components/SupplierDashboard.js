import React, { useState } from 'react';

const SupplierDashboard = ({ setCurrentPage }) => {
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        foodName: '',
        description: '',
        quantity: '',
        quantityUnit: 'servings',
        foodType: '',
        dietary: '',
        startTime: '',
        endTime: ''
    });

    const toggleForm = () => {
        setShowForm(!showForm);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Food item listed successfully! 🎉');
        setFormData({
            foodName: '',
            description: '',
            quantity: '',
            quantityUnit: 'servings',
            foodType: '',
            dietary: '',
            startTime: '',
            endTime: ''
        });
        setShowForm(false);
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Header */}
            <header className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <h1 className="text-2xl font-bold text-green-600">SecondServe</h1>
                            </div>
                            <div className="ml-8">
                                <span className="text-gray-600 text-sm">Supplier Dashboard</span>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="text-sm text-gray-600">
                                Welcome back, <span className="font-semibold text-gray-900">Green Café</span>
                            </div>
                            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                <span className="text-white text-sm font-semibold">GC</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Dashboard Header */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Food Listings</h2>
                    <p className="text-gray-600">Manage your available food items and help reduce waste in your community</p>
                </div>

                {/* Add New Food Item Button */}
                <div className="mb-8">
                    <button 
                        onClick={toggleForm}
                        className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center space-x-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                        </svg>
                        <span>{showForm ? 'Cancel' : 'Add New Food Item'}</span>
                    </button>
                </div>

                {/* Add New Food Item Form */}
                {showForm && (
                    <div className="mb-8 bg-white rounded-xl shadow-lg p-8 animate-slideIn">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-semibold text-gray-900">Add New Food Item</h3>
                            <button 
                                onClick={toggleForm}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Food Name */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Food Name</label>
                                <input 
                                    type="text" 
                                    name="foodName"
                                    value={formData.foodName}
                                    onChange={handleInputChange}
                                    placeholder="e.g., Hot Prepared Meals" 
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all duration-300"
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                                <textarea 
                                    rows="4" 
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="e.g., Freshly prepared rice, curry, and vegetables..." 
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none resize-none transition-all duration-300"
                                    required
                                ></textarea>
                            </div>

                            {/* Quantity */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Quantity</label>
                                <div className="flex space-x-3">
                                    <input 
                                        type="number" 
                                        name="quantity"
                                        value={formData.quantity}
                                        onChange={handleInputChange}
                                        placeholder="10" 
                                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all duration-300"
                                        required
                                    />
                                    <select 
                                        name="quantityUnit"
                                        value={formData.quantityUnit}
                                        onChange={handleInputChange}
                                        className="px-4 py-3 border border-gray-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none bg-white transition-all duration-300"
                                    >
                                        <option value="servings">servings</option>
                                        <option value="items">items</option>
                                        <option value="kg">kg</option>
                                        <option value="pieces">pieces</option>
                                    </select>
                                </div>
                            </div>

                            {/* Food Type */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">Food Type</label>
                                <div className="flex space-x-6">
                                    <label className="flex items-center space-x-3 cursor-pointer">
                                        <input 
                                            type="radio" 
                                            name="foodType" 
                                            value="packaged"
                                            checked={formData.foodType === 'packaged'}
                                            onChange={handleInputChange}
                                            className="w-5 h-5 text-green-600 border-gray-300 focus:ring-green-500"
                                            required
                                        />
                                        <span className="text-gray-700">📦 Packaged</span>
                                    </label>
                                    <label className="flex items-center space-x-3 cursor-pointer">
                                        <input 
                                            type="radio" 
                                            name="foodType" 
                                            value="fresh"
                                            checked={formData.foodType === 'fresh'}
                                            onChange={handleInputChange}
                                            className="w-5 h-5 text-green-600 border-gray-300 focus:ring-green-500"
                                            required
                                        />
                                        <span className="text-gray-700">Fresh/Non-Packaged</span>
                                    </label>
                                </div>
                            </div>

                            {/* Dietary Information */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">Dietary Information</label>
                                <div className="flex space-x-6">
                                    <label className="flex items-center space-x-3 cursor-pointer">
                                        <input 
                                            type="radio" 
                                            name="dietary" 
                                            value="veg"
                                            checked={formData.dietary === 'veg'}
                                            onChange={handleInputChange}
                                            className="w-5 h-5 text-green-600 border-gray-300 focus:ring-green-500"
                                            required
                                        />
                                        <span className="text-gray-700"> Veg</span>
                                    </label>
                                    <label className="flex items-center space-x-3 cursor-pointer">
                                        <input 
                                            type="radio" 
                                            name="dietary" 
                                            value="non-veg"
                                            checked={formData.dietary === 'non-veg'}
                                            onChange={handleInputChange}
                                            className="w-5 h-5 text-green-600 border-gray-300 focus:ring-green-500"
                                            required
                                        />
                                        <span className="text-gray-700">Non-Veg</span>
                                    </label>
                                </div>
                            </div>

                            {/* Pickup Window */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">Pickup Window</label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs text-gray-500 mb-1">Start Time</label>
                                        <input 
                                            type="time" 
                                            name="startTime"
                                            value={formData.startTime}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all duration-300"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-500 mb-1">End Time</label>
                                        <input 
                                            type="time" 
                                            name="endTime"
                                            value={formData.endTime}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all duration-300"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4">
                                <button 
                                    type="submit" 
                                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg w-full md:w-auto transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
                                >
                                    List Food Item
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Active Listings */}
                <div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-6">Your Active Listings</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Food Item Card 1 */}
                        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1">
                                    <h4 className="text-lg font-semibold text-gray-900 mb-1">Vegetable Curry Meals</h4>
                                    <p className="text-sm text-gray-600 mb-3">Fresh curry with rice and vegetables, perfect for lunch</p>
                                </div>
                                <span className="bg-green-100 text-green-600 text-xs font-semibold px-2 py-1 rounded-full">Veg</span>
                            </div>
                            
                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Quantity:</span>
                                    <span className="font-semibold text-gray-900">15 servings</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Pickup:</span>
                                    <span className="font-semibold text-gray-900">2:00 PM - 4:00 PM</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Type:</span>
                                    <span className="font-semibold text-gray-900">Fresh</span>
                                </div>
                            </div>
                            
                            <div className="flex space-x-2">
                                <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                                    Edit
                                </button>
                                <button className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                                    Remove
                                </button>
                            </div>
                        </div>

                        {/* Food Item Card 2 */}
                        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1">
                                    <h4 className="text-lg font-semibold text-gray-900 mb-1">Packaged Sandwiches</h4>
                                    <p className="text-sm text-gray-600 mb-3">Assorted sandwiches with chicken and vegetables</p>
                                </div>
                                <span className="bg-orange-100 text-orange-600 text-xs font-semibold px-2 py-1 rounded-full">Non-Veg</span>
                            </div>
                            
                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Quantity:</span>
                                    <span className="font-semibold text-gray-900">25 items</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Pickup:</span>
                                    <span className="font-semibold text-gray-900">12:00 PM - 6:00 PM</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Type:</span>
                                    <span className="font-semibold text-gray-900">Packaged</span>
                                </div>
                            </div>
                            
                            <div className="flex space-x-2">
                                <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                                    Edit
                                </button>
                                <button className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                                    Remove
                                </button>
                            </div>
                        </div>

                        {/* Food Item Card 3 */}
                        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1">
                                    <h4 className="text-lg font-semibold text-gray-900 mb-1">Fresh Fruit Salad</h4>
                                    <p className="text-sm text-gray-600 mb-3">Mixed seasonal fruits, healthy and refreshing</p>
                                </div>
                                <span className="bg-green-100 text-green-600 text-xs font-semibold px-2 py-1 rounded-full">🥕 Veg</span>
                            </div>
                            
                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Quantity:</span>
                                    <span className="font-semibold text-gray-900">8 servings</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Pickup:</span>
                                    <span className="font-semibold text-gray-900">1:00 PM - 3:00 PM</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Type:</span>
                                    <span className="font-semibold text-gray-900">Fresh</span>
                                </div>
                            </div>
                            
                            <div className="flex space-x-2">
                                <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                                    Edit
                                </button>
                                <button className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-slideIn {
                    animation: slideIn 0.3s ease-out;
                }
            `}</style>
        </div>
    );
};

export default SupplierDashboard;
