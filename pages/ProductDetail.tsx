import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Truck, Check, Minus, Plus, ArrowLeft } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { useStore } from '../context/StoreContext';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const { addToCart } = useStore();
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <Link to="/products" className="text-electric hover:underline">Return to Shop</Link>
      </div>
    );
  }

  // Mock multiple images
  const images = [
    product.image,
    `https://picsum.photos/id/${Number(product.id) * 10}/800/800`,
    `https://picsum.photos/id/${Number(product.id) * 11}/800/800`
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/products" className="inline-flex items-center text-gray-500 hover:text-electric mb-6 transition">
        <ArrowLeft className="h-4 w-4 mr-1" /> Back to Products
      </Link>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden border border-gray-100">
            <img src={images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition ${
                  activeImage === idx ? 'border-electric opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="mb-2 text-electric font-semibold uppercase tracking-wider text-sm">{product.brand}</div>
          <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">{product.name}</h1>
          
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-200'}`} />
              ))}
            </div>
            <span className="text-gray-500 text-sm">{product.reviews} reviews</span>
          </div>

          <div className="text-3xl font-bold text-charcoal mb-6">${product.price}</div>

          <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-50 p-4 rounded-lg">
              <span className="block text-gray-500 text-xs uppercase mb-1">Max Speed</span>
              <span className="block text-xl font-bold text-charcoal">{product.speed} km/h</span>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <span className="block text-gray-500 text-xs uppercase mb-1">Max Range</span>
              <span className="block text-xl font-bold text-charcoal">{product.range} km</span>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <span className="block text-gray-500 text-xs uppercase mb-1">Weight</span>
              <span className="block text-xl font-bold text-charcoal">{product.weight} kg</span>
            </div>
             <div className="bg-gray-50 p-4 rounded-lg">
              <span className="block text-gray-500 text-xs uppercase mb-1">Stock</span>
              <span className={`block text-xl font-bold ${product.inStock ? 'text-eco' : 'text-red-500'}`}>
                {product.inStock ? 'Available' : 'Sold Out'}
              </span>
            </div>
          </div>

          <div className="space-y-3 mb-8">
            {product.features.map((feature, i) => (
              <div key={i} className="flex items-center space-x-2 text-gray-700">
                <div className="bg-green-100 p-1 rounded-full text-eco">
                  <Check className="h-3 w-3" />
                </div>
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-100">
             <div className="flex items-center border border-gray-300 rounded-md w-32">
                <button 
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="px-3 py-2 hover:bg-gray-50 text-gray-600"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="flex-1 text-center font-medium">{qty}</span>
                 <button 
                  onClick={() => setQty(q => q + 1)}
                  className="px-3 py-2 hover:bg-gray-50 text-gray-600"
                >
                  <Plus className="h-4 w-4" />
                </button>
             </div>
             <button
              onClick={() => addToCart(product, qty)}
              disabled={!product.inStock}
              className="flex-1 bg-charcoal text-white py-3 px-6 rounded-md font-bold hover:bg-opacity-90 transition flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
             >
               <ShoppingCart className="h-5 w-5" />
               <span>Add to Cart</span>
             </button>
          </div>

           <div className="mt-6 flex items-center space-x-2 text-sm text-gray-500">
             <Truck className="h-4 w-4" />
             <span>Free delivery on orders over $500</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
