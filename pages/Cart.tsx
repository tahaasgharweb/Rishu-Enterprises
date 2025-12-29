import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowLeft, Minus, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useStore();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-charcoal mb-4">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't found the right ride yet.</p>
        <Link to="/products" className="bg-electric text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-600 transition">
          Browse Scooters
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-charcoal mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="lg:w-2/3 space-y-4">
          {cart.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-4">
              <Link to={`/products/${item.id}`} className="w-full sm:w-24 h-24 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </Link>
              
              <div className="flex-1 text-center sm:text-left">
                <Link to={`/products/${item.id}`} className="font-bold text-lg text-charcoal hover:text-electric">{item.name}</Link>
                <p className="text-sm text-gray-500">{item.brand}</p>
              </div>

              <div className="flex items-center border border-gray-200 rounded-md">
                 <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="px-3 py-1 hover:bg-gray-50 text-gray-600"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                 <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="px-3 py-1 hover:bg-gray-50 text-gray-600"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>

              <div className="font-bold text-lg w-20 text-right">
                ${item.price * item.quantity}
              </div>

              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-red-400 hover:text-red-600 p-2"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          ))}
          
          <Link to="/products" className="inline-flex items-center text-electric hover:underline mt-4">
            <ArrowLeft className="h-4 w-4 mr-1" /> Continue Shopping
          </Link>
        </div>

        {/* Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-3 text-gray-600 text-sm mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-eco">Free</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (Estimated)</span>
                <span>${(cartTotal * 0.08).toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 mb-6">
              <div className="flex justify-between font-bold text-xl text-charcoal">
                <span>Total</span>
                <span>${(cartTotal * 1.08).toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')} 
              className="w-full bg-electric text-white py-3 rounded-md font-bold hover:bg-blue-600 transition"
            >
              Proceed to Checkout
            </button>
            
            <div className="mt-4">
              <input type="text" placeholder="Promo Code" className="w-full px-4 py-2 border border-gray-200 rounded-md text-sm mb-2" />
              <button className="w-full border border-gray-300 text-gray-600 py-2 rounded-md text-sm hover:bg-gray-50">Apply Coupon</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
