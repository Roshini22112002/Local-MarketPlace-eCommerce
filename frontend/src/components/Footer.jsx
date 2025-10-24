import React from 'react';

const Footer = () => {
    return (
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
    );
};

export default Footer;