import React from 'react';
import { BarChart, Users, ShoppingBag, DollarSign } from 'lucide-react';

const Admin = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-charcoal mb-8">Admin Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
            <DollarSign className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Revenue</p>
            <p className="text-2xl font-bold text-charcoal">$24,500</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-full">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Orders</p>
            <p className="text-2xl font-bold text-charcoal">142</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-full">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Active Users</p>
            <p className="text-2xl font-bold text-charcoal">850</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-orange-100 text-orange-600 rounded-full">
            <BarChart className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Conversion Rate</p>
            <p className="text-2xl font-bold text-charcoal">3.2%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
           <h3 className="font-bold text-lg mb-4">Recent Orders</h3>
           <div className="space-y-4">
             {[1, 2, 3, 4, 5].map(i => (
               <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                 <div>
                   <p className="font-medium">Order #{1000 + i}</p>
                   <p className="text-xs text-gray-500">2 hours ago</p>
                 </div>
                 <span className="text-green-600 font-bold">$ {(Math.random() * 1000).toFixed(2)}</span>
               </div>
             ))}
           </div>
         </div>

         <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
           <h3 className="font-bold text-lg mb-4">Inventory Alert</h3>
           <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-md">
                 <span className="font-medium text-red-800">Ranger Max</span>
                 <span className="text-xs bg-red-200 text-red-800 px-2 py-1 rounded">Out of Stock</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-md">
                 <span className="font-medium text-yellow-800">EcoRide City Pro</span>
                 <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded">Low Stock (2 left)</span>
              </div>
           </div>
         </div>
      </div>
    </div>
  );
};

export default Admin;
