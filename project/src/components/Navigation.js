import React, { useState } from 'react';

const Navigation = ({ currentPage, setCurrentPage }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pages = ['home', 'register', 'signin', 'feedback'];

    const getPageName = (page) => {
        if (page === 'register') return 'Register Parlour';
        if (page === 'signin') return 'Sign In';
        if (page === 'feedback') return 'Feedback & Support';
        return page;
    };

    return (
        <nav className="eco-gradient shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo Section */}
                    <div className="flex items-center space-x-2">
                        <div className="text-white text-2xl">🌱</div>
                        <span className="text-white text-xl font-bold">SecondServe</span>
                    </div>
                    
                    {/* Navigation Links - Evenly Distributed */}
                    <div className="hidden md:flex flex-1 justify-center">
                        <div className="flex space-x-12">
                            {pages.map((page) => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`text-white hover:text-green-200 transition-colors capitalize px-4 py-2 rounded-lg ${
                                        currentPage === page 
                                            ? 'text-green-200 bg-white bg-opacity-10' 
                                            : 'hover:bg-white hover:bg-opacity-10'
                                    }`}
                                >
                                    {getPageName(page)}
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    {/* Right Side - Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                    
                    {/* Right Side - Placeholder for future elements (desktop only) */}
                    <div className="hidden md:block w-32">
                        {/* This div ensures the center navigation is truly centered */}
                    </div>
                </div>
            </div>
            
            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-green-700">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {pages.map((page) => (
                            <button
                                key={page}
                                onClick={() => {
                                    setCurrentPage(page);
                                    setMobileMenuOpen(false);
                                }}
                                className="block text-white hover:text-green-200 px-3 py-2 capitalize w-full text-left"
                            >
                                {getPageName(page)}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navigation;