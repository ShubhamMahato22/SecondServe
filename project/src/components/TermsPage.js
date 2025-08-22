import React, { useEffect, useState } from 'react';

const TermsPage = ({ setCurrentPage }) => {
  const [agreed, setAgreed] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString());
  }, []);

  const toggleAgreement = () => {
    setAgreed((prev) => !prev);
  };

  const proceedToRegistration = () => {
    if (!agreed) return;
    localStorage.setItem(
      'termsAccepted',
      JSON.stringify({ accepted: true, timestamp: new Date().toISOString(), version: '1.0' })
    );
    if (setCurrentPage) setCurrentPage('register');
  };

  return (
    <div className="fade-in">
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg p-8 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">📋 Supplier Terms and Conditions</h1>
            <p className="text-green-100">Legal Agreement for Food Suppliers on SecondServe</p>
          </div>
          <button onClick={() => window.print()} className="bg-white text-green-600 px-4 py-2 rounded-lg hover:bg-green-50 transition-colors">
            📄 Print Terms
          </button>
        </div>
      </div>

      <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg mb-8">
        <div className="flex items-start space-x-3">
          <div className="text-2xl">⚠️</div>
          <div>
            <h2 className="text-xl font-bold text-red-800 mb-2">Important Legal Notice</h2>
            <p className="text-red-700">
              Please read these Terms and Conditions carefully before registering as a food supplier on SecondServe. By checking
              the agreement box and completing registration, you legally agree to be bound by all terms outlined below.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Food Supplier Terms and Conditions</h1>
          <p className="text-gray-600">SecondServe Platform Agreement</p>
          <div className="text-sm text-gray-500 mt-2">
            <p>Effective Date: January 1, 2024</p>
            <p>Last Updated: January 1, 2024</p>
            <p>Version: 1.0</p>
          </div>
        </div>

        {/* Section 1 */}
        <div className="border-l-4 border-green-500 pl-4 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">1. Definitions and Interpretation</h2>
          <div className="space-y-3 text-gray-700">
            <p><strong>"Platform"</strong> means the SecondServe web application and all related services.</p>
            <p><strong>"Supplier"</strong> means any restaurant, café, bakery, catering business, grocery store, or food establishment registering on the Platform.</p>
            <p><strong>"Surplus Food"</strong> means excess, unsold, or leftover food items that are safe for consumption.</p>
            <p><strong>"Recipients"</strong> means NGOs, charitable organizations, hostels, volunteers, and community groups receiving food through the Platform.</p>
            <p><strong>"We/Us/Our"</strong> refers to SecondServe and its operators.</p>
            <p><strong>"You/Your"</strong> refers to the food supplier registering on the Platform.</p>
          </div>
        </div>

        {/* Section 2 */}
        <div className="border-l-4 border-green-500 pl-4 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">2. Food Safety and Quality Standards</h2>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg mb-4">
            <h3 className="font-bold text-yellow-800 mb-2">🛡️ Critical Food Safety Requirements</h3>
            <p className="text-yellow-700">These requirements are mandatory and non-negotiable for all suppliers.</p>
          </div>

          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold text-lg mb-2">2.1 Food Safety Compliance</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>You must hold valid food safety certifications and licenses required by local health authorities</li>
                <li>All surplus food must be prepared, stored, and handled according to HACCP principles</li>
                <li>Food must be stored at appropriate temperatures until pickup</li>
                <li>You must maintain detailed records of food preparation dates and storage conditions</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">2.2 Prohibited Items</h3>
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                <p className="text-red-700 font-medium">The following items are strictly prohibited:</p>
                <ul className="list-disc pl-6 space-y-1 text-red-600 mt-2">
                  <li>Expired or spoiled food items</li>
                  <li>Food that has been partially consumed or returned by customers</li>
                  <li>Items containing undisclosed allergens</li>
                  <li>Food stored at improper temperatures</li>
                  <li>Homemade items without proper licensing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3 */}
        <div className="border-l-4 border-green-500 pl-4 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">3. Legal Responsibilities and Liability</h2>

          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold text-lg mb-2">3.1 Supplier Liability</h3>
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg mb-3">
                <p className="text-red-700 font-medium">⚖️ You acknowledge and agree that:</p>
              </div>
              <ul className="list-disc pl-6 space-y-2">
                <li>You are solely responsible for the safety, quality, and legality of all food items you provide</li>
                <li>You will indemnify and hold harmless SecondServe from any claims or damages</li>
                <li>You maintain adequate public liability insurance (minimum $1 million coverage recommended)</li>
                <li>You will comply with all applicable food safety laws and regulations</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">3.2 Platform Liability Limitation</h3>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
                <p className="text-blue-700">
                  SecondServe acts solely as a platform connecting food suppliers with recipients. We do not inspect, test, or
                  guarantee the safety or quality of food items listed on the Platform.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4 */}
        <div className="border-l-4 border-green-500 pl-4 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">4. Platform Usage and Conduct</h2>

          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold text-lg mb-2">4.1 Account Registration</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>You must provide accurate, complete, and up-to-date information during registration</li>
                <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                <li>You must notify us immediately of any unauthorized use of your account</li>
                <li>One account per business entity is permitted</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">4.2 Prohibited Conduct</h3>
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                <p className="text-red-700 font-medium">The following actions are strictly prohibited:</p>
                <ul className="list-disc pl-6 space-y-1 text-red-600 mt-2">
                  <li>Charging recipients for donated food</li>
                  <li>Discriminating against recipients based on protected characteristics</li>
                  <li>Using the Platform for commercial sales rather than surplus donation</li>
                  <li>Providing false or misleading information</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Section 5 */}
        <div className="border-l-4 border-green-500 pl-4 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">5. Contact Information</h2>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
            <div className="text-blue-700">
              <p><strong>SecondServe Support Team</strong></p>
              <p>📧 Email: suppliers@secondserve.com</p>
              <p>📞 Phone: +1 (555) 123-4567</p>
              <p>🌐 Website: www.secondserve.com</p>
              <p><strong>Business Hours:</strong> Monday-Friday, 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Agreement Section */}
      <div
        className="bg-gray-50 border-2 rounded-lg p-6 mb-8 transition-all duration-300"
        style={{ borderColor: agreed ? '#10b981' : '#e5e7eb', backgroundColor: agreed ? '#f0fdf4' : '#f8fafc' }}
      >
        <div className="flex items-start space-x-4">
          <input
            type="checkbox"
            id="termsCheckbox"
            className="w-5 h-5 text-green-600 border-2 border-gray-300 rounded focus:ring-green-500 mt-1"
            checked={agreed}
            onChange={toggleAgreement}
          />
          <div className="flex-1">
            <label htmlFor="termsCheckbox" className="cursor-pointer">
              <h3 className="text-lg font-bold text-gray-800 mb-2">📋 Supplier Agreement Confirmation</h3>
              <div className="text-gray-700 space-y-2">
                <p>By checking this box, I confirm that:</p>
                <ul className="list-disc pl-6 space-y-1 text-sm">
                  <li>I have read and understood all Terms and Conditions above</li>
                  <li>I agree to comply with all food safety and quality standards</li>
                  <li>I accept full legal responsibility for food items I provide</li>
                  <li>I will maintain required licenses and insurance coverage</li>
                  <li>I understand the liability limitations and indemnification requirements</li>
                </ul>
                <p className="font-medium text-gray-800 mt-3">
                  I agree to be legally bound by these Terms and Conditions as a food supplier on the SecondServe platform.
                </p>
              </div>
            </label>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <p>Agreement Date: <span>{currentDate}</span></p>
              <p>Terms Version: 1.0</p>
            </div>
            <button
              id="proceedButton"
              className={
                agreed
                  ? 'bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-all duration-300'
                  : 'bg-gray-400 text-white px-6 py-2 rounded-lg cursor-not-allowed transition-all duration-300'
              }
              disabled={!agreed}
              onClick={proceedToRegistration}
            >
              {agreed ? 'Proceed to Registration ✓' : 'Proceed to Registration'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;

