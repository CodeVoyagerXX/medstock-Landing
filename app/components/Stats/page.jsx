// components/StatsSection.jsx

import React from 'react';
import Image from 'next/image';
const StatsSection = () => {
  return (
    <section className="py-20 px-4 sm:px-10">
      <div className="max-w-8xl mx-auto">

        <div className="relative flex flex-col md:flex-row items-center bg-gray-100 rounded-[48px] p-8 md:p-16 overflow-hidden">
          
          <div className="w-full md:w-3/5 z-10 text-center md:text-left">
            
            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              -What Makes Us <span className=" block text-[#11705D]">Special</span>
            </h2>
            
            <div className="flex mt-12 grid grid-cols-3 gap-8 text-center max-w-lg md:max-w-none mx-auto md:mx-0">
              
              <div>
                <p className="text-4xl sm:text-5xl font-bold text-gray-900">4200+</p>
                <p className="mt-2 text-base text-gray-600">Products</p>
              </div>
              
              <div>
                <p className="text-4xl sm:text-5xl font-bold text-gray-900">98%</p>
                <p className="mt-2 text-base text-gray-600">Positive Feedbacks</p>
              </div>
              
              <div>
                <p className="text-4xl sm:text-5xl font-bold text-gray-900">1000+</p>
                <p className="mt-2 text-base text-gray-600">Customers</p>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-2/5 mt-12 md:mt-0 flex justify-center md:justify-end relative">

          <div className="absolute inset-0 md:relative w-180 h-180 sm:w-96 sm:h-96 
                          bg-white rounded-full 
                          md:ml-auto md:mr-0 
                          transform translate-y-12 md:translate-y-0
                          shadow-xl md:shadow-none 
                          flex items-center justify-center 
                          ">

            <div className="absolute inset-1 md:relative w-60 h-60 sm:w-96 sm:h-96 
                          bg-white rounded-full 
                          md:ml-auto md:mr-0 
                          transform translate-y-12 md:translate-y-0
                          shadow-xl md:shadow-none 
                          flex items-center justify-center 
                          overflow-hidden">
                
                <div className="p-8 text-center">
                    <Image
                        src="/images/logo.png"
                        alt="MedStock Logo"
                        width={150}
                        height={150}
                        className="mx-auto"
                    />
                    
                </div>
            </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default StatsSection;