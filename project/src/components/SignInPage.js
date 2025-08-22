import React, { useState } from 'react';

const SignInPage = ({ setCurrentPage }) => {
    const [formData, setFormData] = useState({
        organizationType: '',
        email: '',
        password: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Sign in successful! Redirecting to order page...');
        if (setCurrentPage) {
            setCurrentPage('order');
        }
    };

    return (
        <section className="py-16 fade-in">
            <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">🤝 Sign In</h2>
                        <p className="text-gray-600">Access food redistribution platform</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Organization Type</label>
                            <select
                                name="organizationType"
                                value={formData.organizationType}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            >
                                <option value="">Select Type</option>
                                <option value="ngo">NGO</option>
                                <option value="volunteer">Volunteer Group</option>
                                <option value="hostel">Hostel/Shelter</option>
                                <option value="community">Community Center</option>
                            </select>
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
                                placeholder="your@email.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                placeholder="••••••••"
                            />
                        </div>

                        <button type="submit" className="w-full eco-gradient text-white py-3 px-6 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                            Sign In
                        </button>

                        <div className="text-center">
                            <p className="text-sm text-gray-600">
                                New organization?
                                <button
                                    type="button"
                                    onClick={() => alert('Organization registration form would be displayed here. For demo purposes, please use the sign-in form.')}
                                    className="text-green-600 hover:text-green-700 font-medium ml-1"
                                >
                                    Register here
                                </button>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default SignInPage;

