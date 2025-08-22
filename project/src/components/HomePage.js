import React from 'react';

const HomePage = ({ setCurrentPage }) => {
    return (
        <div className="fade-in">
            {/* Hero Section */}
            <section className="eco-gradient text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">🌍 Second Chances for Surplus Food</h1>
                    <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
                        Connect surplus food from parlours directly to NGOs, volunteers, and hostels. Together, we can eliminate food waste and feed communities.
                    </p>
                    <div className="space-x-4">
                        <button onClick={() => setCurrentPage('register')} className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-green-50 transition-colors">
                            Register Your Parlour
                        </button>
                        <button onClick={() => setCurrentPage('signin')} className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-green-600 transition-colors">
                            Get Food
                        </button>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="bounce-in">
                            <div className="text-4xl mb-4">🍽️</div>
                            <h3 className="text-3xl font-bold text-green-600 mb-2">1000+</h3>
                            <p className="text-gray-600">Meals Redistributed Daily</p>
                        </div>
                        <div className="bounce-in" style={{animationDelay: '0.2s'}}>
                            <div className="text-4xl mb-4">🏪</div>
                            <h3 className="text-3xl font-bold text-green-600 mb-2">150+</h3>
                            <p className="text-gray-600">Partner Parlours</p>
                        </div>
                        <div className="bounce-in" style={{animationDelay: '0.4s'}}>
                            <div className="text-4xl mb-4">🤝</div>
                            <h3 className="text-3xl font-bold text-green-600 mb-2">80+</h3>
                            <p className="text-gray-600">NGOs & Organizations</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-16 bg-green-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">How SecondServe Works</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                step: 1,
                                title: "Parlours Register",
                                description: "Food establishments register and list their surplus food in packaged or non-packaged categories."
                            },
                            {
                                step: 2,
                                title: "Organizations Order",
                                description: "NGOs, volunteers, and hostels sign in and place orders for available food items."
                            },
                            {
                                step: 3,
                                title: "Scheduled Pickup",
                                description: "Food is collected at designated times, ensuring freshness and efficient distribution."
                            }
                        ].map((item, index) => (
                            <div key={index} className="text-center fade-in" style={{animationDelay: `${index * 0.2}s`}}>
                                <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                                <p className="text-gray-600">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What Our Community Says Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">⭐ What Our Community Says</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Join thousands of organizations and food suppliers making a difference in their communities.
                        </p>
                    </div>

                    {/* Review Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                        <div className="text-center p-4 bg-green-50 rounded-lg">
                            <div className="text-3xl font-bold text-green-600">4.9</div>
                            <div className="text-sm text-gray-600">Average Rating</div>
                            <div className="text-yellow-400 text-lg">⭐⭐⭐⭐⭐</div>
                        </div>
                        <div className="text-center p-4 bg-blue-50 rounded-lg">
                            <div className="text-3xl font-bold text-blue-600">2,847</div>
                            <div className="text-sm text-gray-600">Total Reviews</div>
                        </div>
                        <div className="text-center p-4 bg-purple-50 rounded-lg">
                            <div className="text-3xl font-bold text-purple-600">15,000+</div>
                            <div className="text-sm text-gray-600">Meals Rescued</div>
                        </div>
                        <div className="text-center p-4 bg-orange-50 rounded-lg">
                            <div className="text-3xl font-bold text-orange-600">500+</div>
                            <div className="text-sm text-gray-600">Active Partners</div>
                        </div>
                    </div>

                    {/* Featured Reviews */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                name: "Maria Santos",
                                organization: "Single Mother of 3",
                                rating: 5,
                                review: "SecondServe has saved my family over $200/month on groceries. My kids get fresh restaurant meals that I could never afford.",
                                avatar: "👩‍👧‍👦"
                            },
                            {
                                name: "Sarah Johnson",
                                organization: "City Food Bank",
                                rating: 5,
                                review: "SecondServe has revolutionized how we source food donations. We've increased our food rescue by 300%!",
                                avatar: "🏛️"
                            },
                            {
                                name: "Mike Chen",
                                organization: "Golden Dragon Restaurant",
                                rating: 5,
                                review: "Instead of wasting perfectly good food, we now help feed families in need. The pickup process is seamless.",
                                avatar: "🍜"
                            }
                        ].map((review, index) => (
                            <div key={index} className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
                                <div className="flex items-center mb-4">
                                    <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-xl mr-4">
                                        {review.avatar}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-800">{review.name}</h3>
                                        <p className="text-sm text-gray-600">{review.organization}</p>
                                        <div className="text-yellow-400 text-sm mt-1">
                                            {'⭐'.repeat(review.rating)}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-gray-700 text-sm leading-relaxed">{review.review}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Success Stories Section */}
            <section className="py-16 bg-gradient-to-r from-green-50 to-blue-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">🌟 Success Stories</h2>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Consumer Story */}
                        <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center text-2xl mr-4">
                                    👩‍👧‍👦
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Maria's Family</h3>
                                    <p className="text-sm text-gray-600">Single Mother, Denver</p>
                                </div>
                            </div>
                            <p className="text-gray-700 mb-4">
                                "SecondServe has saved my family over $200/month on groceries. My kids get fresh restaurant meals and bakery treats that I could never afford."
                            </p>
                            <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
                        </div>

                        {/* NGO Story */}
                        <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl mr-4">
                                    🏠
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Hope Shelter Foundation</h3>
                                    <p className="text-sm text-gray-600">Homeless Shelter, Chicago</p>
                                </div>
                            </div>
                            <p className="text-gray-700 mb-4">
                                "SecondServe has been a game-changer for our shelter. We now receive fresh meals from 12 local restaurants daily, feeding 200+ people every day."
                            </p>
                            <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
                        </div>

                        {/* Supplier Story */}
                        <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-2xl mr-4">
                                    🍞
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Green Valley Bakery</h3>
                                    <p className="text-sm text-gray-600">Local Bakery, Portland</p>
                                </div>
                            </div>
                            <p className="text-gray-700 mb-4">
                                "Instead of throwing away day-old bread and pastries, we now donate them through SecondServe. It's reduced our waste by 80%!"
                            </p>
                            <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer Section */}
            <footer className="bg-gray-800 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* Company Info */}
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center space-x-2 mb-4">
                                <div className="text-white text-3xl">🌱</div>
                                <span className="text-white text-2xl font-bold">SecondServe</span>
                            </div>
                            <p className="text-gray-300 mb-4 max-w-md">
                                Connecting surplus food from parlours directly to NGOs, volunteers, and hostels. 
                                Together, we can eliminate food waste and feed communities.
                            </p>
                            <div className="flex space-x-4">
                                <div className="text-gray-400 hover:text-white transition-colors">
                                    📧 support@secondserve.com
                                </div>
                                <div className="text-gray-400 hover:text-white transition-colors">
                                    📞 +1 (555) 123-4567
                                </div>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4 text-green-400">Quick Links</h3>
                            <ul className="space-y-2">
                                <li>
                                    <button 
                                        onClick={() => setCurrentPage('register')}
                                        className="text-gray-300 hover:text-green-400 transition-colors"
                                    >
                                        Register
                                    </button>
                                </li>
                                <li>
                                    <button 
                                        onClick={() => setCurrentPage('signin')}
                                        className="text-gray-300 hover:text-green-400 transition-colors"
                                    >
                                        Get Food
                                    </button>
                                </li>
                                <li>
                                    <button 
                                        onClick={() => setCurrentPage('order')}
                                        className="text-gray-300 hover:text-green-400 transition-colors"
                                    >
                                        Order Food
                                    </button>
                                </li>
                            </ul>
                        </div>

                        {/* About & Terms */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4 text-green-400">Legal & Info</h3>
                            <ul className="space-y-2">
                                <li>
                                    <button 
                                        onClick={() => setCurrentPage('about')}
                                        className="text-gray-300 hover:text-green-400 transition-colors"
                                    >
                                        About Us
                                    </button>
                                </li>
                                <li>
                                    <button 
                                        onClick={() => setCurrentPage('terms')}
                                        className="text-gray-300 hover:text-green-400 transition-colors"
                                    >
                                        Terms & Conditions
                                    </button>
                                </li>
                                <li>
                                    <span className="text-gray-500 text-sm">
                                        Privacy Policy
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="border-t border-gray-700 mt-8 pt-8 text-center">
                        <p className="text-gray-400 text-sm">
                            © 2024 SecondServe. All rights reserved. Making food waste a thing of the past.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;