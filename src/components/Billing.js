import React, { useState } from "react";
import "./Billing.css";

const juiceMenu = [
  { name: "Orange Juice", price: 50, discount: 0 },
  { name: "Apple Juice", price: 60, discount: 10 },
  { name: "Mango Juice", price: 70, discount: 15 },
  { name: "Pineapple Juice", price: 55, discount: 5 },
  { name: "Grape Juice", price: 65, discount: 0 },
];

const Billing = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const addToCart = (juice) => {
    const discountedPrice = juice.price - (juice.price * juice.discount) / 100;
    setCart([...cart, { ...juice, finalPrice: discountedPrice }]);
    setTotal((prev) => prev + discountedPrice);
  };

  const handleClear = () => {
    setCart([]);
    setTotal(0);
  };

  return (
    <div className="billing-container">
      <h2>Available Juices</h2>
      <ul>
        {juiceMenu.map((juice, idx) => (
          <li key={idx}>
            <span>
              {juice.name} - ₹{juice.price}
              {juice.discount > 0 && (
                <strong> (-{juice.discount}% off)</strong>
              )}
            </span>
            <button onClick={() => addToCart(juice)}>Add</button>
          </li>
        ))}
      </ul>

      <h2>🛒 Cart</h2>
      {cart.length === 0 ? (
        <p>No items added</p>
      ) : (
        <ul>
          {cart.map((item, i) => (
            <li key={i}>
              {item.name} - ₹{item.finalPrice.toFixed(2)}
            </li>
          ))}
        </ul>
      )}

      <h3>Total Bill: ₹{total.toFixed(2)}</h3>
      <button className="clear-btn" onClick={handleClear} disabled={cart.length === 0}>
        Clear
      </button>
    </div>
  );
};

export default Billing;