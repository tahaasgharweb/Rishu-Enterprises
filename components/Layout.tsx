import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, User as UserIcon, Menu, X, Search, Zap, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { cart, user, logout, comparisonList } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setIsMenuOpen(false);
    }
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-charcoal font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 text-electric">
              <Zap className="h-8 w-8 fill-current" />
              <span className="text-xl font-bold tracking-tight">Rishu Enterprises</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className={`hover:text-electric transition ${location.pathname === '/' ? 'text-electric font-medium' : ''}`}>Home</Link>
              <Link to="/products" className={`hover:text-electric transition ${location.pathname === '/products' ? 'text-electric font-medium' : ''}`}>Products</Link>
              <Link to="/about" className={`hover:text-electric transition ${location.pathname === '/about' ? 'text-electric font-medium' : ''}`}>About</Link>
              <Link to="/contact" className={`hover:text-electric transition ${location.pathname === '/contact' ? 'text-electric font-medium' : ''}`}>Contact</Link>
            </nav>

            {/* Search Bar (Desktop) */}
            <form onSubmit={handleSearch} className="hidden md:flex items-center relative w-64">
              <input
                type="text"
                placeholder="Search scooters..."
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-electric focus:ring-1 focus:ring-electric transition"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 h-4 w-4 text-gray-400" />
            </form>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              {/* Compare Icon */}
               {comparisonList.length > 0 && (
                <Link to="/compare" className="relative p-2 hover:bg-gray-100 rounded-full transition hidden sm:flex">
                  <span className="sr-only">Compare</span>
                   <div className="flex items-center justify-center h-5 w-5 border-2 border-charcoal rounded text-xs font-bold">{comparisonList.length}</div>
                </Link>
              )}

              <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition">
                <ShoppingCart className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-eco text-white text-xs font-bold h-5 w-5 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>

              {user ? (
                <div className="relative group">
                  <Link to="/profile" className="p-2 hover:bg-gray-100 rounded-full transition flex items-center">
                    <UserIcon className="h-6 w-6" />
                  </Link>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 hidden group-hover:block border border-gray-100">
                    <div className="px-4 py-2 text-sm text-gray-700 border-b">Hi, {user.name}</div>
                    <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</Link>
                    {user.isAdmin && <Link to="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Admin</Link>}
                    <button onClick={logout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Logout</button>
                  </div>
                </div>
              ) : (
                <Link to="/login" className="hidden sm:block px-4 py-2 bg-charcoal text-white rounded-md hover:bg-opacity-90 transition text-sm font-medium">
                  Login
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 rounded-md border border-gray-200"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </form>
            <nav className="flex flex-col space-y-3">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Home</Link>
              <Link to="/products" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Products</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">About</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Contact</Link>
              <Link to="/compare" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium flex items-center justify-between">
                Compare {comparisonList.length > 0 && <span className="bg-gray-200 px-2 py-0.5 rounded-full text-sm">{comparisonList.length}</span>}
              </Link>
              {!user && (
                 <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-electric">Login / Register</Link>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-charcoal text-white pt-12 pb-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Zap className="h-6 w-6 text-electric" />
                <span className="text-xl font-bold">Rishu Enterprises</span>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering your journey with sustainable, affordable, and high-performance electric scooters.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Shop</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/products" className="hover:text-electric">All Scooters</Link></li>
                <li><Link to="/products?sort=new" className="hover:text-electric">New Arrivals</Link></li>
                <li><Link to="/products?sort=popular" className="hover:text-electric">Best Sellers</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/about" className="hover:text-electric">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-electric">Contact</Link></li>
                <li><Link to="/privacy" className="hover:text-electric">Privacy Policy</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Newsletter</h3>
              <p className="text-gray-400 text-sm mb-4">Subscribe for updates and exclusive offers.</p>
              <div className="flex">
                <input type="email" placeholder="Your email" className="bg-gray-700 text-white px-4 py-2 rounded-l-md w-full focus:outline-none" />
                <button className="bg-electric px-4 py-2 rounded-r-md hover:bg-blue-600 transition">Go</button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Rishu Enterprises. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
