import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck as TruckIcon, CheckCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';

const Checkout = () => {
  const { cart, cartTotal, placeOrder, clearCart } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Simple form state
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    exp: '',
    cvv: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const newOrder: Order = {
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString(),
        total: cartTotal * 1.08,
        status: 'Processing',
        items: [...cart]
      };
      placeOrder(newOrder);
      setLoading(false);
      setStep(3);
    }, 2000);
  };

  if (cart.length === 0 && step !== 3) {
    navigate('/products');
    return null;
  }

  if (step === 3) {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-lg">
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-eco" />
          </div>
          <h2 className="text-3xl font-bold text-charcoal mb-4">Order Confirmed!</h2>
          <p className="text-gray-500 mb-8">Thank you for your purchase. Your order has been received and is being processed.</p>
          <button 
            onClick={() => navigate('/profile')} 
            className="w-full bg-electric text-white py-3 rounded-md font-bold hover:bg-blue-600 transition"
          >
            View Order Status
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center mb-12">
          <div className={`flex items-center ${step >= 1 ? 'text-electric' : 'text-gray-300'}`}>
            <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center font-bold">1</div>
            <span className="ml-2 font-medium">Shipping</span>
          </div>
          <div className={`w-16 h-0.5 mx-4 ${step >= 2 ? 'bg-electric' : 'bg-gray-200'}`}></div>
          <div className={`flex items-center ${step >= 2 ? 'text-electric' : 'text-gray-300'}`}>
            <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center font-bold">2</div>
            <span className="ml-2 font-medium">Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form Side */}
          <div className="space-y-6">
            {step === 1 && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold mb-4 flex items-center"><TruckIcon className="mr-2 h-5 w-5" /> Shipping Address</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input name="name" value={formData.name} onChange={handleChange} type="text" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                    <input name="address" value={formData.address} onChange={handleChange} type="text" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                      <input name="city" value={formData.city} onChange={handleChange} type="text" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                    </div>
                     <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
                      <input name="zip" value={formData.zip} onChange={handleChange} type="text" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                    </div>
                  </div>
                  <button onClick={() => setStep(2)} className="w-full bg-charcoal text-white py-3 rounded-md font-bold mt-4 hover:bg-gray-800">
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                 <h3 className="text-xl font-bold mb-4 flex items-center"><CreditCard className="mr-2 h-5 w-5" /> Payment Details</h3>
                 <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name</label>
                    <input name="cardName" value={formData.cardName} onChange={handleChange} type="text" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                    <input name="cardNumber" value={formData.cardNumber} onChange={handleChange} type="text" placeholder="0000 0000 0000 0000" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                      <input name="exp" value={formData.exp} onChange={handleChange} type="text" placeholder="MM/YY" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                    </div>
                     <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                      <input name="cvv" value={formData.cvv} onChange={handleChange} type="password" placeholder="123" className="w-full border border-gray-300 rounded-md px-3 py-2" />
                    </div>
                  </div>
                  <div className="flex gap-4 mt-4">
                    <button onClick={() => setStep(1)} className="w-1/3 bg-gray-200 text-gray-700 py-3 rounded-md font-bold hover:bg-gray-300">
                      Back
                    </button>
                    <button 
                      onClick={handlePlaceOrder} 
                      disabled={loading}
                      className="w-2/3 bg-electric text-white py-3 rounded-md font-bold hover:bg-blue-600 disabled:opacity-50"
                    >
                      {loading ? 'Processing...' : `Pay $${(cartTotal * 1.08).toFixed(2)}`}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Side */}
          <div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <h3 className="font-bold text-lg mb-4">Order Summary</h3>
              <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-2">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white rounded overflow-hidden flex-shrink-0">
                         <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-medium text-charcoal">{item.name}</p>
                        <p className="text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span>${item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-2 text-sm text-gray-600">
                 <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                 <div className="flex justify-between">
                  <span>Tax (8%)</span>
                  <span>${(cartTotal * 0.08).toFixed(2)}</span>
                </div>
                 <div className="flex justify-between font-bold text-lg text-charcoal pt-2">
                  <span>Total</span>
                  <span>${(cartTotal * 1.08).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
