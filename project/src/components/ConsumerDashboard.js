import React, { useState } from 'react';

const ConsumerDashboard = ({ setCurrentPage }) => {
    const [currentRating, setCurrentRating] = useState(0);
    const [activeTab, setActiveTab] = useState('review');
    const [reviewTitle, setReviewTitle] = useState('Review for: Select an order to review');

    const updateStars = (rating) => {
        setCurrentRating(rating);
    };

    const switchTab = (tabName) => {
        setActiveTab(tabName);
    };

    const openFeedback = (foodItem, supplier) => {
        setActiveTab('review');
        setReviewTitle(`Review for: ${foodItem} from ${supplier}`);
        // Scroll to feedback section
        document.querySelector('.bg-white.rounded-xl.card-shadow')?.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    };

    const handleReviewSubmit = (e) => {
        e.preventDefault();
        alert('Review submitted successfully! Thank you for your feedback. 🌟');
        e.target.reset();
        setCurrentRating(0);
    };

    const handleComplaintSubmit = (e) => {
        e.preventDefault();
        alert('Complaint submitted successfully! We will review your concern and get back to you soon. 📋');
        e.target.reset();
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Header */}
            <header className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <h1 className="text-2xl font-bold text-primary">SecondServe</h1>
                            </div>
                            <nav className="ml-8 flex space-x-8">
                                <a href="#" className="text-primary font-semibold">Dashboard</a>
                                <a href="#" className="text-gray-600 hover:text-gray-900">Browse Food</a>
                                <a href="#" className="text-gray-600 hover:text-gray-900">My Orders</a>
                            </nav>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="text-sm text-gray-600">Welcome back, <span className="font-semibold text-gray-900">Sarah</span></div>
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                <span className="text-white text-sm font-semibold">S</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Dashboard Header */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">My Dashboard</h2>
                    <p className="text-gray-600">Track your orders and share feedback to help improve our community</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* My Recent Orders Section */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-2xl font-semibold text-gray-900">My Recent Orders</h3>
                            <a href="#" className="text-primary hover:text-primary-dark text-sm font-medium">View All Orders</a>
                        </div>

                        <div className="space-y-4">
                            {/* Order Card 1 */}
                            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">Vegetable Curry Meals</h4>
                                        <p className="text-sm text-gray-600 mb-2">Green Cafe Downtown</p>
                                        <p className="text-xs text-gray-500">Picked up on March 15, 2024</p>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">Completed</span>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => openFeedback('Vegetable Curry Meals', 'Green Cafe Downtown')} 
                                    className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white px-6 py-2 rounded-lg font-medium text-sm w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                                >
                                    Leave Feedback
                                </button>
                            </div>

                            {/* Order Card 2 */}
                            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">Fresh Fruit Salad</h4>
                                        <p className="text-sm text-gray-600 mb-2">Healthy Bites Cafe</p>
                                        <p className="text-xs text-gray-500">Picked up on March 12, 2024</p>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">Completed</span>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => openFeedback('Fresh Fruit Salad', 'Healthy Bites Cafe')} 
                                    className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white px-6 py-2 rounded-lg font-medium text-sm w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                                >
                                    Leave Feedback
                                </button>
                            </div>

                            {/* Order Card 3 */}
                            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <h4 className="text-lg font-semibold text-gray-900 mb-1">Packaged Sandwiches</h4>
                                        <p className="text-sm text-gray-600 mb-2">Corner Deli Express</p>
                                        <p className="text-xs text-gray-500">Picked up on March 10, 2024</p>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">Completed</span>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => openFeedback('Packaged Sandwiches', 'Corner Deli Express')} 
                                    className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white px-6 py-2 rounded-lg font-medium text-sm w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                                >
                                    Leave Feedback
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Feedback & Support Center Section */}
                    <div className="bg-white rounded-xl shadow-lg">
                        <div className="p-6 border-b border-gray-200">
                            <h3 className="text-2xl font-semibold text-gray-900">Feedback & Support Center</h3>
                        </div>

                        {/* Tab Navigation */}
                        <div className="flex border-b border-gray-200">
                            <button 
                                onClick={() => switchTab('review')} 
                                className={`flex-1 py-4 px-6 text-sm font-medium text-center transition-all duration-200 ${
                                    activeTab === 'review' 
                                        ? 'border-b-3 border-primary text-primary bg-primary bg-opacity-5' 
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                Write a Review
                            </button>
                            <button 
                                onClick={() => switchTab('complaint')} 
                                className={`flex-1 py-4 px-6 text-sm font-medium text-center transition-all duration-200 ${
                                    activeTab === 'complaint' 
                                        ? 'border-b-3 border-primary text-primary bg-primary bg-opacity-5' 
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                Raise a Complaint
                            </button>
                            <button 
                                onClick={() => switchTab('history')} 
                                className={`flex-1 py-4 px-6 text-sm font-medium text-center transition-all duration-200 ${
                                    activeTab === 'history' 
                                        ? 'border-b-3 border-primary text-primary bg-primary bg-opacity-5' 
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                My Feedback History
                            </button>
                        </div>

                        {/* Tab Content */}
                        <div className="p-6">
                            {/* Write a Review Tab */}
                            {activeTab === 'review' && (
                                <div className="animate-fadeIn">
                                    <div className="mb-6">
                                        <h4 className="text-lg font-semibold text-gray-900 mb-2">{reviewTitle}</h4>
                                        <p className="text-sm text-gray-600">Share your experience to help other community members</p>
                                    </div>

                                    <form onSubmit={handleReviewSubmit} className="space-y-6">
                                        {/* Star Rating */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-3">Overall Rating</label>
                                            <div className="flex gap-1">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button
                                                        key={star}
                                                        type="button"
                                                        onClick={() => updateStars(star)}
                                                        className={`text-2xl transition-colors duration-200 ${
                                                            star <= currentRating ? 'text-yellow-400' : 'text-gray-300'
                                                        } hover:text-yellow-400`}
                                                    >
                                                        ★
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Review Text */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Your Review</label>
                                            <textarea 
                                                rows="5" 
                                                placeholder="Share your experience... What did you like? Was the food fresh and high-quality?" 
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 outline-none resize-none"
                                                required
                                            />
                                        </div>

                                        {/* Upload Photo */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Upload a Photo (Optional)</label>
                                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors">
                                                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                <p className="mt-2 text-sm text-gray-600">Click to upload or drag and drop</p>
                                                <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                                            </div>
                                        </div>

                                        {/* Submit Button */}
                                        <button type="submit" className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white px-8 py-3 rounded-lg font-semibold w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                                            Submit Review
                                        </button>
                                    </form>
                                </div>
                            )}

                            {/* Raise a Complaint Tab */}
                            {activeTab === 'complaint' && (
                                <div className="animate-fadeIn">
                                    <div className="mb-6">
                                        <h4 className="text-lg font-semibold text-gray-900 mb-2">Submit a Complaint</h4>
                                        <p className="text-sm text-gray-600">Help us maintain platform quality by reporting issues</p>
                                    </div>

                                    <form onSubmit={handleComplaintSubmit} className="space-y-6">
                                        {/* Select Order */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Select Order</label>
                                            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 outline-none" required>
                                                <option value="">Select an order...</option>
                                                <option value="order1">Vegetable Curry Meals - Green Cafe Downtown</option>
                                                <option value="order2">Fresh Fruit Salad - Healthy Bites Cafe</option>
                                                <option value="order3">Packaged Sandwiches - Corner Deli Express</option>
                                            </select>
                                        </div>

                                        {/* Issue Type */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Issue Type</label>
                                            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 outline-none" required>
                                                <option value="">Select issue type...</option>
                                                <option value="food-safety">Food Safety Concern</option>
                                                <option value="incorrect-item">Incorrect Item</option>
                                                <option value="unprofessional">Supplier Was Unprofessional</option>
                                                <option value="no-show">Supplier No-Show</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>

                                        {/* Complaint Details */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Complaint Details</label>
                                            <textarea 
                                                rows="5" 
                                                placeholder="Please describe the issue in detail. Your feedback is crucial for maintaining platform quality." 
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 outline-none resize-none"
                                                required
                                            />
                                        </div>

                                        {/* Upload Evidence */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Evidence</label>
                                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-amber-500 transition-colors">
                                                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                <p className="mt-2 text-sm text-gray-600">Upload photos or documents</p>
                                                <p className="text-xs text-gray-500">PNG, JPG, PDF up to 10MB</p>
                                            </div>
                                        </div>

                                        {/* Submit Button */}
                                        <button type="submit" className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-3 rounded-lg font-semibold w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                                            Submit Complaint
                                        </button>
                                    </form>
                                </div>
                            )}

                            {/* My Feedback History Tab */}
                            {activeTab === 'history' && (
                                <div className="animate-fadeIn">
                                    <div className="mb-6">
                                        <h4 className="text-lg font-semibold text-gray-900 mb-2">My Feedback History</h4>
                                        <p className="text-sm text-gray-600">View all your previous reviews and complaints</p>
                                    </div>

                                    <div className="space-y-4">
                                        {/* Review History Item */}
                                        <div className="border border-gray-200 rounded-lg p-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h5 className="font-semibold text-gray-900">Green Cafe Downtown</h5>
                                                    <p className="text-sm text-gray-600">Vegetable Curry Meals</p>
                                                </div>
                                                <div className="text-right">
                                                    <div className="flex text-yellow-400 text-sm mb-1">★★★★★</div>
                                                    <p className="text-xs text-gray-500">March 15, 2024</p>
                                                </div>
                                            </div>
                                            <p className="text-sm text-gray-700">"Excellent food quality and great service. The curry was fresh and delicious!"</p>
                                        </div>

                                        {/* Complaint History Item */}
                                        <div className="border border-gray-200 rounded-lg p-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h5 className="font-semibold text-gray-900">Corner Deli Express</h5>
                                                    <p className="text-sm text-gray-600">Food Safety Concern</p>
                                                </div>
                                                <div className="text-right">
                                                    <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">Resolved</span>
                                                    <p className="text-xs text-gray-500 mt-1">March 8, 2024</p>
                                                </div>
                                            </div>
                                            <p className="text-sm text-gray-700">"The sandwich packaging was damaged and food seemed to be sitting out too long."</p>
                                        </div>

                                        {/* Another Review */}
                                        <div className="border border-gray-200 rounded-lg p-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h5 className="font-semibold text-gray-900">Healthy Bites Cafe</h5>
                                                    <p className="text-sm text-gray-600">Fresh Fruit Salad</p>
                                                </div>
                                                <div className="text-right">
                                                    <div className="flex text-yellow-400 text-sm mb-1">★★★★☆</div>
                                                    <p className="text-xs text-gray-500">March 5, 2024</p>
                                                </div>
                                            </div>
                                            <p className="text-sm text-gray-700">"Good variety of fruits, though some pieces were a bit overripe."</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConsumerDashboard;
