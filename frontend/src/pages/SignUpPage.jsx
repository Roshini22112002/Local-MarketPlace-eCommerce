import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';

const SignUpPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const userTypeFromQuery = new URLSearchParams(location.search).get('type');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: userTypeFromQuery || ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate successful signup
    // In a real app, this would involve API call and account creation
    navigate('/signin');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />

      {/* Split-screen layout */}
      <div className="flex flex-1 flex-col lg:flex-row pt-20">
        {/* Left side - Branding/Illustration */}
        <div className="flex-1 bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center p-8 lg:p-12 order-2 lg:order-1">
          <div className="text-center text-white max-w-md">
            <div className="mb-8">
              {/* Simple icons representing buyers and sellers */}
              <div className="flex justify-center space-x-8 mb-6">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                  </svg>
                </div>
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2L3 7v11a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V7l-7-5z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">Connect Buyers & Sellers Locally</h1>
            <p className="text-lg lg:text-xl opacity-90">Find the perfect products from local sellers or showcase your items to nearby buyers.</p>
          </div>
        </div>

        {/* Right side - Form */}
        <div className="flex-1 flex items-center justify-center p-8 lg:p-12 order-1 lg:order-2">
          <div className="w-full max-w-md">
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">Create your account</h2>
            <p className="text-center text-green-600 text-sm mb-6">Join us today</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, userType: 'buyer' })}
                  className={`w-full py-3 px-4 border rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-green-500 ${formData.userType === 'buyer' ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                >
                  I'm a Buyer
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, userType: 'seller' })}
                  className={`w-full py-3 px-4 border rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-green-500 ${formData.userType === 'seller' ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                >
                  I'm a Seller
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors duration-200"
              >
                Sign Up
              </button>
            </form>

            <p className="text-center text-gray-600 text-sm mt-4">
              Already have an account? <Link to="/signin" className="text-green-600 hover:text-green-700 font-medium">Sign in</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-500">&copy; 2024 LocalFinds. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="text-gray-500 hover:text-gray-800">About</a>
            <a href="#" className="text-gray-500 hover:text-gray-800">Contact</a>
            <a href="#" className="text-gray-500 hover:text-gray-800">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-gray-800">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SignUpPage;
