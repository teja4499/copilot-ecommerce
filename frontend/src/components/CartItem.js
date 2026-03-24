import React from 'react';

const CartItem = ({ item, onRemove, onUpdateQuantity }) => {
  const handleDecrease = () => {
    if (item.quantity > 1) {
      onUpdateQuantity(item.quantity - 1);
    }
  };

  const handleIncrease = () => {
    onUpdateQuantity(item.quantity + 1);
  };

  return (
    <div className="flex gap-4 bg-white p-4 rounded-lg shadow">
      {/* Product Image */}
      <div className="w-24 h-24 flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover rounded"
        />
      </div>

      {/* Product Details */}
      <div className="flex-grow">
        <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
        <p className="text-blue-600 font-bold">${item.price.toFixed(2)}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleDecrease}
          className="bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded flex items-center justify-center font-bold"
        >
          −
        </button>
        <span className="w-8 text-center font-bold">{item.quantity}</span>
        <button
          onClick={handleIncrease}
          className="bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded flex items-center justify-center font-bold"
        >
          +
        </button>
      </div>

      {/* Item Total */}
      <div className="text-right">
        <p className="text-lg font-bold text-gray-800">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
        <button
          onClick={onRemove}
          className="text-red-600 hover:text-red-800 text-sm font-semibold mt-2"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
