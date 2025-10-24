import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { NavSearchIcon, MenuIcon, CloseIcon } from './Icons.jsx';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [hasScrolled, setHasScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setHasScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);

        // Cleanup the event listener on component unmount
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <header className={`fixed top-0 left-0 w-full z-20 transition-all duration-200 bg-white/80 backdrop-blur-md ${hasScrolled ? 'shadow-lg border-b border-white/20' : 'border-b border-transparent'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="flex items-center justify-between h-20">
                    {/* Logo and Nav Links */}
                    <div className="flex items-center space-x-8">
                        <Link to="/" className="flex items-center space-x-2">
                            <span className="w-8 h-8 bg-green-500 rounded-md"></span>
                            <span className="text-2xl font-bold text-gray-800">LocalFinds</span>
                        </Link>
                        <div className="hidden md:flex items-center space-x-6">
                            <Link to="/marketplace" className="text-gray-600 hover:text-green-500 font-medium">Explore</Link>
                            <Link to="/chat" className="text-gray-600 hover:text-green-500 font-medium">Chat</Link>
                            <Link to="/product-detail" className="text-gray-600 hover:text-green-500 font-medium">Product</Link>
                            <Link to="/help" className="text-gray-600 hover:text-green-500 font-medium">Help</Link>
                        </div>
                    </div>

                    {/* Search and Auth Buttons */}
                    <div className="hidden md:flex items-center space-x-4">
                        <div className="hidden md:block relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <NavSearchIcon />
                            </span>
                            <input
                                className="w-full pl-10 pr-4 py-2 border rounded-full text-sm bg-gray-100 focus:outline-none focus:ring-2 focus:ring-green-400"
                                type="text"
                                placeholder="Search products..."
                            />
                        </div>
                        <Link to="/signin" className="hidden sm:block text-gray-600 font-medium px-4 py-2 rounded-md hover:bg-gray-100">Log In</Link>
                        <Link to="/signup" className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2 rounded-md transition duration-200">Sign Up</Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center space-x-2 md:hidden">
                        <Link to="/signin" className="text-gray-600 font-medium px-3 py-2 text-sm rounded-md hover:bg-gray-100">Log In</Link>
                        <Link to="/signup" className="bg-green-500 hover:bg-green-600 text-white font-semibold px-3 py-2 text-sm rounded-md transition duration-200">Sign Up</Link>
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-gray-800 focus:outline-none">
                            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                        </button>

                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`md:hidden absolute top-20 left-0 w-full bg-white/95 backdrop-blur-md shadow-lg rounded-b-lg p-4 ${isMenuOpen ? 'block' : 'hidden'}`}>
                    <div className="flex flex-col space-y-4">
                        <Link to="/marketplace" className="text-gray-600 hover:text-green-500 font-medium py-2">Explore</Link>
                        <Link to="/chat" className="text-gray-600 hover:text-green-500 font-medium py-2">Chat</Link>
                        <Link to="/product-detail" className="text-gray-600 hover:text-green-500 font-medium py-2">Product</Link>
                        <Link to="/help" className="text-gray-600 hover:text-green-500 font-medium py-2">Help</Link>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;