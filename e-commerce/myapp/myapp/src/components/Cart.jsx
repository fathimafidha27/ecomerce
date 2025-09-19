import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      price: 2499,
      qty: 1,
      image: "https://via.placeholder.com/80",
    },
    {
      id: 2,
      name: "Smartphone Case",
      price: 499,
      qty: 2,
      image: "https://via.placeholder.com/80",
    },
    {
      id: 3,
      name: "USB-C Cable",
      price: 299,
      qty: 1,
      image: "https://via.placeholder.com/80",
    },
  ]);

  const navigate = useNavigate();

  const updateQty = (id, change) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + change) } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleExit = () => {
    navigate("/Home"); // redirect to home page
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-6">
        <h1 className="text-2xl font-bold mb-6">Your Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b pb-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded"
                  />
                  <div>
                    <h2 className="font-semibold">{item.name}</h2>
                    <p className="text-gray-500">₹{item.price}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="ml-4 text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center pt-6">
              <h2 className="text-xl font-bold">Total:</h2>
              <span className="text-xl font-semibold">₹{totalAmount}</span>
            </div>

            {/* Checkout Button */}
            <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-lg mt-4">
              Proceed to Checkout
            </button>

            {/* Exit Button */}
            <button
              onClick={handleExit}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg mt-2"
            >
              Exit to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
