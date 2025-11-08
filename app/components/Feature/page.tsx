// components/FeatureSections.jsx

import React from 'react';
import Image from 'next/image';

const FeatureSections = () => {
  return (
    <>
      <section className="py-20 px-4 sm:px-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between p-8">
          
          {/* Left Content Area (Title and Description) */}
          <div className="w-full lg:w-1/2 mb-12 lg:mb-0 text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
              -What Exactly <span className="block text-teal-600">MedStock Do ?</span>
            </h2>
            
            <p className="mt-6 text-lg text-gray-600 max-w-xl mx-auto lg:mx-0">
              MedStock is a all-in-one e-commerce dashboard that unifies your online orders, inventory, prescriptions, and patient care into a single, intelligent command center.
            </p>
          </div>

          {/* Right Content Area (Pill Graphic and Callouts) */}
          <div className="w-full lg:w-1/2 flex justify-center relative h-[450px]">
            <div className="absolute top-1/2 left-2/3 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px]">
                <Image
                    src="/images/feature/2679.png"
                    alt="Pill graphic symbolizing key features"
                    layout="fill"
                    objectFit="contain"
                    priority
                />
            </div>
            
            {/* Seamless Order Management (Top Right) */}
            <div className="absolute top-10 right-10 text-center transform -translate-y-1/2">
                <span className="bg-gray-100/70 backdrop-blur-sm px-3 py-1 text-sm font-medium text-teal-600 rounded-full border border-teal-600/50">
                    Seamless Order Management
                </span>

            </div>

            {/* Verification of Digital Prescription (Middle Left) */}
            <div className="absolute top-[55%] left-0 text-center transform -translate-y-1/2">
                <span className="bg-gray-100/70 backdrop-blur-sm px-3 py-1 text-sm font-medium text-teal-600 rounded-full border border-teal-600/50">
                    Verification of Digital Prescription
                </span>
            </div>

            {/* Smart Inventory Management (Bottom Right) */}
            <div className="absolute bottom-10 right-0 text-center transform translate-y-1/2">
                <span className="bg-gray-100/70 backdrop-blur-sm px-3 py-1 text-sm font-medium text-teal-600 rounded-full border border-teal-600/50">
                    Smart Inventory Management
                </span>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
};

export default FeatureSections;