import React from 'react';
import { Link } from 'react-router-dom';
import Cart from '../components/Cart';

const CartPage = () => {
  return (
    <div>
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8 mb-8">
        <div className="max-w-7xl mx-auto px-4">
          <Link to="/" className="text-blue-100 hover:text-white mb-4 inline-block">
            ← Back to Products
          </Link>
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Cart />
      </div>
    </div>
  );
};

export default CartPage;
