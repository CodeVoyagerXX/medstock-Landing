import Image from 'next/image';
import React from 'react';

const MedStockLogoPlaceholder = '/images/logo.png'; 

const GetStartedSection = () => {
  return (
    <section className="bg-white py-20 px-4 mt-10 mb-5">
      <div className="container mx-auto max-w-4xl">
        
        {/* Header Section: Logo, Title, and Subtitle */}
        <div className="flex items-center mb-16 md:mb-20">
          {/* Logo Circle */}
          <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mr-6 shadow-sm">
            <Image
              src={MedStockLogoPlaceholder} 
              alt="MED & STOCK Logo"
              width={100}
              height={100}
              className="object-contain mt-2"
            />
          </div>

          {/* Title and Subtitle */}
          <div>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-gray-800 leading-tight">
              <span className="text-black">-Get </span>
              <span className="text-[#3c9e78] font-medium">Started</span>
            </h2>
            <p className="text-base md:text-lg text-gray-500 mt-1">
              Get Up and Running in Days, Not Months
            </p>
          </div>
        </div>

        {/* Steps Section */}
        <div className="flex flex-col space-y-8 md:space-y-12">
          
          {/* Step 1: Integrate & Connect */}
          <div className="flex items-start md:items-center space-x-4 md:space-x-8">
            <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#3c9e78] flex items-center justify-center text-xl md:text-2xl font-semibold text-[#3c9e78]">
              01
            </div>
            <div className="flex-grow bg-gray-50 p-6 md:p-8 rounded-2xl shadow-sm">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
                Integrate & Connect
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                Securely link your existing systems (POS, supplier portals, etc.).
              </p>
            </div>
          </div>

          {/* Step 2: Onboard & Train */}
          <div className="flex items-start md:items-center space-x-4 md:space-x-8 md:ml-20"> {/* Indent for visual flow */}
            <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#3c9e78] flex items-center justify-center text-xl md:text-2xl font-semibold text-[#3c9e78]">
              02
            </div>
            <div className="flex-grow bg-gray-50 p-6 md:p-8 rounded-2xl shadow-sm">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
                Onboard & Train
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                Our team provides quick, comprehensive training for your staff.
              </p>
            </div>
          </div>

          {/* Step 3: Go Live & Thrive */}
          <div className="flex items-start md:items-center space-x-4 md:space-x-8">
            <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#3c9e78] flex items-center justify-center text-xl md:text-2xl font-semibold text-[#3c9e78]">
              03
            </div>
            <div className="flex-grow bg-gray-50 p-6 md:p-8 rounded-2xl shadow-sm">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
                Go Live & Thrive
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                Start managing your pharmacy more efficiently from day one.
              </p>
            </div>
          </div>

        </div> {/* End Steps Section */}

      </div>
    </section>
  );
};

export default GetStartedSection;
