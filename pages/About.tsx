import React from 'react';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold text-charcoal mb-6">About Rishu Enterprises</h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          We are on a mission to revolutionize urban mobility. We believe that sustainable transportation should be accessible, affordable, and fun for everyone.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
           <img src="https://picsum.photos/id/191/800/600" alt="Team" className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-600 mb-4">
            Founded in 2024, Rishu Enterprises started with a simple idea: electric scooters shouldn't cost a fortune. We saw a gap in the market for high-quality, reliable, and reasonably priced EVs.
          </p>
          <p className="text-gray-600">
            Today, we serve thousands of happy commuters across the country, providing them with a greener way to get from point A to point B.
          </p>
        </div>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
         <div className="p-6">
           <div className="text-4xl font-bold text-electric mb-2">10k+</div>
           <p className="text-gray-500">Scooters Sold</p>
         </div>
         <div className="p-6">
           <div className="text-4xl font-bold text-electric mb-2">500k</div>
           <p className="text-gray-500">Miles Ridden</p>
         </div>
         <div className="p-6">
           <div className="text-4xl font-bold text-electric mb-2">0%</div>
           <p className="text-gray-500">Carbon Emissions</p>
         </div>
       </div>
    </div>
  );
};

export default About;
