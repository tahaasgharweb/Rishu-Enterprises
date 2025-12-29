import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, BarChart2 } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart, addToCompare, comparisonList } = useStore();
  const isComparing = comparisonList.some(p => p.id === product.id);

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition duration-300 border border-gray-100 overflow-hidden group flex flex-col h-full">
      <Link to={`/products/${product.id}`} className="relative block h-48 overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
        />
        {!product.inStock && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            Out of Stock
          </div>
        )}
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-2">
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{product.brand}</p>
          <Link to={`/products/${product.id}`}>
            <h3 className="text-lg font-bold text-charcoal hover:text-electric transition truncate">{product.name}</h3>
          </Link>
        </div>
        
        <div className="flex items-center space-x-1 mb-3">
          <Star className="h-4 w-4 text-yellow-400 fill-current" />
          <span className="text-sm font-medium text-gray-700">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-4">
            <div className='bg-gray-50 p-1 rounded text-center'>
               <span className='block font-semibold text-charcoal'>{product.speed} km/h</span>
               Speed
            </div>
            <div className='bg-gray-50 p-1 rounded text-center'>
               <span className='block font-semibold text-charcoal'>{product.range} km</span>
               Range
            </div>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-electric">${product.price}</span>
          <div className="flex space-x-2">
             <button
              onClick={() => addToCompare(product)}
              disabled={isComparing}
              className={`p-2 rounded-full border ${isComparing ? 'bg-gray-100 text-gray-400' : 'border-gray-200 text-gray-600 hover:text-electric hover:border-electric'} transition`}
              title="Compare"
            >
              <BarChart2 className="h-5 w-5" />
            </button>
            <button
              onClick={() => addToCart(product)}
              disabled={!product.inStock}
              className="p-2 bg-charcoal text-white rounded-full hover:bg-opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
              title="Add to Cart"
            >
              <ShoppingCart className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
