import React, { useState } from 'react';

const RegisterPage = ({ setCurrentPage }) => {
    const [formData, setFormData] = useState({
        businessName: '',
        contactPerson: '',
        email: '',
        phone: '',
        address: '',
        businessType: '',
        foodCategories: [],
        dailySurplus: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleCheckboxChange = (category) => {
        setFormData(prev => ({
            ...prev,
            foodCategories: prev.foodCategories.includes(category)
                ? prev.foodCategories.filter(c => c !== category)
                : [...prev.foodCategories, category]
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Registration submitted successfully! Redirecting to your supplier dashboard...');
        
        // Reset form
        setFormData({
            businessName: '',
            contactPerson: '',
            email: '',
            phone: '',
            address: '',
            businessType: '',
            foodCategories: [],
            dailySurplus: ''
        });
        
        // Navigate to supplier dashboard
        if (setCurrentPage) {
            setCurrentPage('supplier-dashboard');
        }
    };

    return (
        <section className="py-16 fade-in">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">🏪 Register Your Food Parlour</h2>
                        <p className="text-gray-600">Join our mission to reduce food waste and help communities</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
                                <input
                                    type="text"
                                    name="businessName"
                                    value={formData.businessName}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Your Restaurant Name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Contact Person</label>
                                <input
                                    type="text"
                                    name="contactPerson"
                                    value={formData.contactPerson}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Manager Name"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                placeholder="business@example.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                placeholder="+1 (555) 123-4567"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Business Address</label>
                            <textarea
                                name="address"
                                value={formData.address}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                rows="3"
                                placeholder="Full business address"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Business Type</label>
                            <select
                                name="businessType"
                                value={formData.businessType}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            >
                                <option value="">Select Business Type</option>
                                <option value="restaurant">Restaurant</option>
                                <option value="cafe">Cafe</option>
                                <option value="bakery">Bakery</option>
                                <option value="catering">Catering Service</option>
                                <option value="grocery">Grocery Store</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Typical Food Categories (Check all that apply)</label>
                            <div className="grid grid-cols-2 gap-4 mt-2">
                                {['Packaged Foods', 'Fresh Prepared Meals', 'Baked Goods', 'Beverages'].map((category) => (
                                    <label key={category} className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={formData.foodCategories.includes(category)}
                                            onChange={() => handleCheckboxChange(category)}
                                            className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                                        />
                                        <span className="ml-2 text-sm text-gray-700">{category}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Daily Surplus</label>
                            <select
                                name="dailySurplus"
                                value={formData.dailySurplus}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            >
                                <option value="">Select Range</option>
                                <option value="1-10">1-10 meals</option>
                                <option value="11-25">11-25 meals</option>
                                <option value="26-50">26-50 meals</option>
                                <option value="51-100">51-100 meals</option>
                                <option value="100+">100+ meals</option>
                            </select>
                        </div>

                        <button type="submit" className="w-full eco-gradient text-white py-3 px-6 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                            Register
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default RegisterPage;

