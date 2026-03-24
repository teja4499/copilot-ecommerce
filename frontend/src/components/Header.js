import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Header = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-bold hover:text-blue-100">
            🛍️ E-Store
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link to="/" className="hover:text-blue-100">
              Products
            </Link>
            <Link to="/cart" className="hover:text-blue-100">
              Cart
            </Link>
          </nav>
        </div>

        <Link
          to="/cart"
          className="relative bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <span>🛒</span>
          <span>Cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
};

export default Header;
