import Image from 'next/image';
import React from 'react';
import Link from 'next/link';


const GoalsSection = () => {
  return (
    <>
     
      <section className="bg-white py-20 px-4 mt-10">
        <div className="container mx-auto max-w-5xl text-center">
            
          <h2 className="text-5xl font-light mb-14">
            <span className="text-black">-What Our</span>
            <br />
            <span className="text-[#3c9e78] font-medium">Customers Say</span>
          </h2>
          
          <p className="max-w-2xl mx-auto text-gray-600 mb-12">
            MedStock is an all-in-one e-commerce dashboard that unifies your online orders, inventory, prescriptions, and patient care into a single, intelligent command center.
          </p>

          <div className="flex justify-center ">
            <Link href="/feedback" passHref>
              <div className="inline-flex items-center border border-gray-400 rounded-full py-3 px-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <span className="text-base font-medium text-gray-800 mr-4">View More Customer Feedbacks</span>
                <span className="text-xl text-gray-800">↗</span>
              </div>
            </Link>
          </div>
          
          <div className="relative h-[600px] md:h-[450px] -mt-100 -ml-30 -mr-30">
             
            <TestimonialCard 
                name="Alicia Kayes" 
                handle="@aliciakaye" 
                platform="Instagram" 
                text="This product has been a lifesaver for me and my company both, inventory management hasn't been easier" 
                className="absolute top-0 left-0 w-64 -m-10 shadow-lg"
            />
            
            <TestimonialCard 
                name="Kris Newmann" 
                handle="@krisnewmann" 
                platform="LinkedIn" 
                text="I highly recommend this product. I am a Pharmacist and this has helped me a lot. The smart inventory management was my favourite and is actually a useful feature. I could manage my work remotely with it too." 
                className="absolute top-[200px] left-0 w-64 -m-10 mt-10 shadow-lg hidden md:block"
            />
            
            <TestimonialCard 
                name="Amanda Kayes" 
                handle="@a_kayes" 
                platform="Instagram" 
                text="Good and Best !" 
                className="absolute top-0 right-0 w-64 -m-10 shadow-lg"
            />
            
            <TestimonialCard 
                name="Robert Huffkins" 
                handle="@roberth" 
                platform="Facebook" 
                text="I have been using this product from 3 years now. Great Product!" 
                className="absolute top-[180px] right-0 -m-10 w-64 shadow-lg"
            />
            
            <TestimonialCard 
                name="Robert Huffkins" 
                handle="@roberth" 
                platform="Facebook" 
                text="I have been using this product from 2 years now. Awesome" 
                className="absolute top-[350px] right-0 w-64 -m-10 mt-3 shadow-lg hidden md:block"
            />

          </div>
        </div>
      </section>
    </>
  );
};

// Helper Component for Testimonial Card
type TestimonialCardProps = {
  name: string;
  handle: string;
  platform: string;
  text: string;
  className?: string;
};

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, handle, platform, text, className }) => (
    <div className={`p-6 bg-white border border-gray-200 rounded-lg ${className}`}>
        <div className="flex items-center mb-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full mr-2">
                {/* Placeholder for Profile Picture */}
            </div>
            <div>
                <p className="font-semibold text-sm">{name}</p>
                <p className="text-xs text-gray-500">{handle}</p>
            </div>
        </div>
        <p className="text-sm text-gray-700 mb-3">{text}</p>
        <p className="text-xs text-[#3c9e78] font-medium">#{platform}</p>
    </div>
);

export default GoalsSection;
