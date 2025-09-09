import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navigate = useNavigate();

  const handleContactClick = () => {
    navigate('/contact');
  }

  return (
    <nav className="bg-white p-4 md:py-2.5 md:px-24 fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold text-green-500">
          Quick<span className="text-gray-900">Funds</span>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <a href="#home" className="text-gray-600 hover:text-gray-900">
            Home
          </a>
          <a href="#services" className="text-gray-600 hover:text-gray-900">
            Services
          </a>
          <a href="#how-we-work?" className="text-gray-600 hover:text-gray-900">
            How we work?
          </a>
          <a href="#about" className="text-gray-600 hover:text-gray-900">
            About Us
          </a>
          <button onClick={handleContactClick} className="bg-gray-800 text-white py-2 px-6 rounded-md hover:bg-gray-700 transition-colors">
            Contact us
          </button>
        </div>

        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-gray-600 focus:outline-none">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              ></path>
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden mt-4">
          <div className="flex flex-col space-y-4">
            <a href="#home" className="block text-gray-600 hover:text-gray-900">
              Home
            </a>
            <a href="#services" className="block text-gray-600 hover:text-gray-900">
              Services
            </a>
            <a href="#how-we-work?" className="block text-gray-600 hover:text-gray-900">
              How we work?
            </a>
            <a href="#about" className="block text-gray-600 hover:text-gray-900">
              About Us
            </a>
            <button onClick={handleContactClick} className="bg-gray-800 text-white py-2 px-6 rounded-md w-full hover:bg-gray-700 transition-colors">
              Contact us
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;