// components/Header.jsx

import React from 'react';
import Image from 'next/image';

const Header = () => {
  return (
    <header className="flex justify-between items-center  sm:px-10  mx-auto">

      <div className="flex items-center space-x-2">
        <Image
          src="/images/logo.png"
          alt="MedStock Logo"
          width={100}
          height={100}
          className="object-contain"
        />
      </div>

      <nav className="hidden md:flex space-x-8 text-lg text-gray-700 font-medium">
        <a href="#about" className="hover:text-blue-600 transition duration-150">About Us</a>
        <a href="#products" className="hover:text-blue-600 transition duration-150">Products</a>
        <a href="#contact" className="hover:text-blue-600 transition duration-150">Contact Us</a>
      </nav>

      <div className="flex space-x-4">
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-50 transition duration-150">
          Login
        </button>
        <button className="px-4 py-2 bg-teal-800 text-white rounded-full text-sm font-medium hover:bg-green-600 transition duration-150 shadow-md">
          Sign Up
        </button>
      </div>
    </header>
  );
};

export default Header;