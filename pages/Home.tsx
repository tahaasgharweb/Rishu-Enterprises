import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, Headphones, Star } from 'lucide-react';
import { MOCK_PRODUCTS, TESTIMONIALS } from '../constants';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 4);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative bg-charcoal text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal to-transparent z-10"></div>
        <img 
          src="https://picsum.photos/id/111/1920/1080" 
          alt="Scooter Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Ride the Future with <span className="text-electric">Rishu</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Affordable, eco-friendly, and high-performance electric scooters for the modern urban commuter. Join the green revolution today.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/products" className="bg-electric text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-600 transition text-center">
                Shop Now
              </Link>
              <Link to="/about" className="bg-transparent border border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-charcoal transition text-center">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-4">
            <div className="p-3 bg-blue-50 rounded-lg text-electric">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">Free Shipping</h3>
              <p className="text-gray-500 text-sm">On all orders over $500. Fast and secure delivery to your doorstep.</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-4">
            <div className="p-3 bg-green-50 rounded-lg text-eco">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">2-Year Warranty</h3>
              <p className="text-gray-500 text-sm">Comprehensive coverage for battery and motor. Ride with peace of mind.</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start space-x-4">
            <div className="p-3 bg-purple-50 rounded-lg text-purple-600">
              <Headphones className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">AI Support</h3>
              <p className="text-gray-500 text-sm">24/7 assistance from our smart AI chatbot to help you choose the right ride.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-charcoal mb-2">Featured Scooters</h2>
            <p className="text-gray-500">Top picks for this month</p>
          </div>
          <Link to="/products" className="text-electric font-medium hover:underline flex items-center">
            View All <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-charcoal text-center mb-12">What Our Riders Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-white p-8 rounded-xl shadow-sm relative">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < t.rating ? 'fill-current' : 'text-gray-300'}`} />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-6">"{t.text}"</p>
                <div className="font-bold text-charcoal">- {t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-4">
        <div className="bg-electric rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
           <div className="relative z-10 max-w-2xl mx-auto">
             <h2 className="text-3xl font-bold mb-4">Stay in the Loop</h2>
             <p className="mb-8 opacity-90">Subscribe to our newsletter for the latest e-scooter news, exclusive discounts, and maintenance tips.</p>
             <div className="flex flex-col sm:flex-row gap-2">
               <input type="email" placeholder="Enter your email address" className="flex-1 px-4 py-3 rounded-md text-charcoal focus:outline-none" />
               <button className="bg-charcoal text-white px-6 py-3 rounded-md font-bold hover:bg-gray-800 transition">Subscribe</button>
             </div>
           </div>
           <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white opacity-10 rounded-full"></div>
           <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-32 h-32 bg-white opacity-10 rounded-full"></div>
        </div>
      </section>
    </div>
  );
};

export default Home;