import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import RegisterPage from './components/RegisterPage';
import SignInPage from './components/SignInPage';
import OrderPage from './components/OrderPage';
import AboutPage from './components/AboutPage';
import Chatbot from './components/Chatbot';
import TermsPage from './components/TermsPage';
import SupplierDashboard from './components/SupplierDashboard';
import ConsumerDashboard from './components/ConsumerDashboard';

const App = () => {
    const [currentPage, setCurrentPage] = useState('home');

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <HomePage setCurrentPage={setCurrentPage} />;
            case 'register':
                return <RegisterPage setCurrentPage={setCurrentPage} />;
            case 'signin':
                return <SignInPage setCurrentPage={setCurrentPage} />;
            case 'order':
                return <OrderPage />;
            case 'about':
                return <AboutPage />;
            case 'terms':
                return <TermsPage setCurrentPage={setCurrentPage} />;
            case 'supplier-dashboard':
                return <SupplierDashboard setCurrentPage={setCurrentPage} />;
            case 'feedback':
                return <ConsumerDashboard setCurrentPage={setCurrentPage} />;
            default:
                return <HomePage setCurrentPage={setCurrentPage} />;
        }
    };

    return (
        <div className="bg-gray-50 leaf-pattern min-h-screen">
            <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
            {renderPage()}
            <Chatbot />
        </div>
    );
};

export default App;