import React from 'react';
import { useStore } from '../context/StoreContext';
import { X, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Compare = () => {
  const { comparisonList, removeFromCompare, addToCart } = useStore();

  if (comparisonList.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">No Products to Compare</h2>
        <p className="text-gray-500 mb-6">Select products from the shop to see how they stack up.</p>
        <Link to="/products" className="text-electric hover:underline font-bold">Browse Scooters</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 overflow-x-auto">
      <h1 className="text-3xl font-bold text-charcoal mb-8">Product Comparison</h1>
      
      <div className="min-w-[800px]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="p-4 bg-gray-50 border border-gray-200 w-1/4">Features</th>
              {comparisonList.map(product => (
                <th key={product.id} className="p-4 border border-gray-200 w-1/4 relative align-top">
                  <button 
                    onClick={() => removeFromCompare(product.id)}
                    className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <img src={product.image} alt={product.name} className="w-full h-32 object-cover rounded-md mb-3" />
                  <Link to={`/products/${product.id}`} className="font-bold text-lg hover:text-electric block mb-1">
                    {product.name}
                  </Link>
                  <div className="text-electric font-bold text-xl">${product.price}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-4 font-bold border border-gray-200 bg-gray-50">Brand</td>
              {comparisonList.map(p => <td key={p.id} className="p-4 border border-gray-200">{p.brand}</td>)}
            </tr>
            <tr>
              <td className="p-4 font-bold border border-gray-200 bg-gray-50">Range</td>
              {comparisonList.map(p => <td key={p.id} className="p-4 border border-gray-200">{p.range} km</td>)}
            </tr>
            <tr>
              <td className="p-4 font-bold border border-gray-200 bg-gray-50">Top Speed</td>
              {comparisonList.map(p => <td key={p.id} className="p-4 border border-gray-200">{p.speed} km/h</td>)}
            </tr>
            <tr>
              <td className="p-4 font-bold border border-gray-200 bg-gray-50">Weight</td>
              {comparisonList.map(p => <td key={p.id} className="p-4 border border-gray-200">{p.weight} kg</td>)}
            </tr>
             <tr>
              <td className="p-4 font-bold border border-gray-200 bg-gray-50">Features</td>
              {comparisonList.map(p => (
                <td key={p.id} className="p-4 border border-gray-200">
                  <ul className="text-sm space-y-1">
                    {p.features.map(f => (
                      <li key={f} className="flex items-center"><Check className="h-3 w-3 text-green-500 mr-1"/> {f}</li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 border border-gray-200 bg-gray-50"></td>
              {comparisonList.map(p => (
                <td key={p.id} className="p-4 border border-gray-200 text-center">
                  <button 
                    onClick={() => addToCart(p)}
                    disabled={!p.inStock}
                    className="bg-charcoal text-white px-6 py-2 rounded-md hover:bg-gray-800 disabled:opacity-50"
                  >
                    Add to Cart
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Compare;
