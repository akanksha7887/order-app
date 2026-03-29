import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Home from './Home';
import About from './About';
import Cereals from './Cereals';
import Cart from "./Cart";
import Navbar from './Navbar';
import Spices from './Spices';
import VegetablesFruits from './VegetablesFruits';
import axios from "axios";

function App() {

  const [cart, setCart] = useState([]);

  // ✅ ADD TO CART
  const addToCart = (product, qty) => {
    const item = {
      ...product,
      id: product.id || Date.now(), // ensure unique id
      qty: qty,
      total: product.price * qty
    };

    setCart([...cart, item]);
  };

  // ✅ REMOVE FROM CART (API CONNECTED)
  const removeFromCart = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/cart/remove/${id}`);

      const updatedCart = cart.filter(item => item.id !== id);
      setCart(updatedCart);

    } catch (error) {
      console.error(error);
      alert("Failed to remove item");
    }
  };

  return (
    <div className="App">
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          <Route path="/cereals" element={<Cereals addToCart={addToCart} />} />
          <Route path="/spices" element={<Spices addToCart={addToCart} />} />
          <Route path="/vegetables" element={<VegetablesFruits addToCart={addToCart} />} />

          <Route path="/cart" element={<Cart cart={cart} onRemove={removeFromCart} />} />
        </Routes>

      </Router>
    </div>
  );
}

export default App;