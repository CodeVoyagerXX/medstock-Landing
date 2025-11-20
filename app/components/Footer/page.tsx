import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

// Placeholder for the MED & STOCK logo
const MedStockLogoPlaceholder = '/images/logo.png'; 

// Placeholder icons (In a real project, you would use React Icons like 'fa-instagram', 'fa-linkedin', 'fa-facebook')
const InstagramIcon = () => <div className="w-4 h-4 rounded-full bg-pink-500 mr-2"></div>;
const LinkedInIcon = () => <div className="w-4 h-4 rounded-sm bg-blue-600 mr-2"></div>;
const FacebookIcon = () => <div className="w-4 h-4 rounded-full bg-blue-800 mr-2"></div>;

const Footer = () => {
  return (
    <footer className="relative bg-white pt-20 pb-4 px-4 overflow-hidden">
      
      {/* Abstract wave background (Simulated using CSS) */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gray-50/50 transform -translate-y-1/2 z-0" 
           style={{ clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0% 100%)' }}>
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-200 pb-12">
          
          {/* 1. Logo and Social Media (Left Column) */}
          <div className="flex flex-col space-y-4">
            {/* Logo */}
            <div className="mb-4">
              <Image
                src={MedStockLogoPlaceholder} 
                alt="MED & STOCK Logo"
                width={100}
                height={40}
                className="object-contain"
              />
            </div>
            
            {/* Social Links */}
            <div className="space-y-2">
              <Link href="https://instagram.com/MedStock" passHref className="flex items-center text-sm text-gray-600 hover:text-gray-800 transition-colors">
                <InstagramIcon />
                <span>Instagram | @MedStock</span>
              </Link>
              <Link href="https://linkedin.com/company/MedStock" passHref className="flex items-center text-sm text-gray-600 hover:text-gray-800 transition-colors">
                <LinkedInIcon />
                <span>LinkedIn | @MedStock</span>
              </Link>
              <Link href="https://facebook.com/MedStock" passHref className="flex items-center text-sm text-gray-600 hover:text-gray-800 transition-colors">
                <FacebookIcon />
                <span>Facebook | @MedStock</span>
              </Link>
            </div>
          </div>

          {/* 2. Newsletter Subscription (Middle Column) */}
          <div className="flex flex-col items-start md:items-center">
            <p className="text-gray-700 font-medium mb-4">Subscribe to our newsletter</p>
            <form className="flex w-full max-w-sm">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-grow p-3 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-[#3c9e78]"
                aria-label="Email subscription"
              />
              <button
                type="submit"
                className="bg-black text-white px-6 py-3 rounded-r-md hover:bg-gray-800 transition-colors"
              >
                Go
              </button>
            </form>
          </div>

          {/* 3. Navigation Links (Right Column) */}
          <div className="flex flex-col items-start md:items-end space-y-3">
            <Link href="/about" passHref className="text-gray-700 hover:text-[#3c9e78] transition-colors">
              About Us
            </Link>
            <Link href="/products" passHref className="text-gray-700 hover:text-[#3c9e78] transition-colors">
              Products
            </Link>
            <Link href="/contact" passHref className="text-gray-700 hover:text-[#3c9e78] transition-colors">
              Contact
            </Link>
          </div>
          
        </div>

        {/* Bottom Copyright */}
        <div className="text-center pt-4 text-xs text-gray-500">
          <p>Blitz&Beyond | All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;