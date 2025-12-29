import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-charcoal text-center mb-12">Get in Touch</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-6">Send us a Message</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-md" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-md"></textarea>
            </div>
            <button className="bg-electric text-white px-6 py-3 rounded-md font-bold hover:bg-blue-600 transition">
              Send Message
            </button>
          </form>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-bold mb-6">Contact Info</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gray-100 rounded-lg text-electric">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Visit Us</h3>
                  <p className="text-gray-500">123 Green Street<br/>Eco District, CA 90210</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                 <div className="p-3 bg-gray-100 rounded-lg text-electric">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Call Us</h3>
                  <p className="text-gray-500">+1 (555) 123-4567</p>
                  <p className="text-gray-400 text-xs">Mon-Fri, 9am - 6pm</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                 <div className="p-3 bg-gray-100 rounded-lg text-electric">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Email Us</h3>
                  <p className="text-gray-500">support@rishuenterprises.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 p-6 rounded-xl">
             <h3 className="font-bold text-electric mb-2">Need quick help?</h3>
             <p className="text-sm text-gray-600 mb-4">Our AI assistant Sparky is available 24/7 to answer your product questions.</p>
             <button className="text-electric font-bold hover:underline">Open Chat</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
