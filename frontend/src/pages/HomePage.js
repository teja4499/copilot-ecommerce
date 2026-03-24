import React from 'react';
import ProductList from '../components/ProductList';

const HomePage = () => {
  return (
    <div>
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 mb-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Welcome to E-Store</h1>
          <p className="text-xl text-blue-100">
            Discover amazing products at great prices
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-8">Featured Products</h2>
        <ProductList />
      </div>
    </div>
  );
};

export default HomePage;
