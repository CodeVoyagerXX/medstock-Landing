// components/HeroSection.jsx

import React from 'react';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-10 pt-16 pb-24 flex flex-col md:flex-row items-center bg-gray-100">
      
      {/* Left Content Column */}
      <div className="md:w-1/2 mb-12 md:mb-0">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 leading-tight">
          Stop Managing Chaos. Start Managing <span className="block">Your Pharmacy.</span>
        </h1>
        
        <p className="mt-6 text-lg text-gray-600 max-w-lg">
          MedStock is a all-in-one e-commerce dashboard that unifies your online orders, inventory, prescriptions, and patient care into a single, intelligent command center.
        </p>
        
        <button className="mt-8 px-8 py-3 bg-teal-700 text-white text-lg font-semibold rounded-full shadow-lg hover:bg-teal-800 transition duration-300">
          SIGN UP
        </button>
      </div>

      {/* Right Illustration Column */}
      <div className="md:w-1/2 flex justify-center md:justify-end relative">
        {/* Placeholder for the complex illustration */}
        <div className="w-full max-w-lg h-150 flex items-center justify-center">
          <Image
            src="/images/hero/3781341.png"
            alt="Hero Illustration"
            layout="fill"
            objectFit="contain"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;