import React from 'react';
import { useStore } from '../context/StoreContext';
import { Package, User } from 'lucide-react';

const Profile = () => {
  const { user, orders, logout } = useStore();

  if (!user) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="md:w-64 bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-3 flex items-center justify-center">
              <User className="h-10 w-10 text-gray-500" />
            </div>
            <h2 className="font-bold text-lg">{user.name}</h2>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
          <nav className="space-y-2">
            <button className="w-full text-left px-4 py-2 bg-blue-50 text-electric rounded-md font-medium">Order History</button>
            <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-600 rounded-md">Account Settings</button>
            <button onClick={logout} className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 rounded-md mt-4">Logout</button>
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-charcoal mb-6">Order History</h1>
          
          {orders.length === 0 ? (
            <div className="bg-white p-8 rounded-xl border border-gray-100 text-center">
              <Package className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No orders placed yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-500">Order ID: #{order.id}</p>
                      <p className="text-sm text-gray-500">Date: {new Date(order.date).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                       <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                         order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                       }`}>
                         {order.status}
                       </span>
                       <p className="font-bold mt-1">${order.total.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-3 text-sm">
                        <img src={item.image} alt={item.name} className="w-10 h-10 rounded object-cover" />
                        <span className="flex-1">{item.name} <span className="text-gray-400">x{item.quantity}</span></span>
                        <span>${item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
