import React from 'react';

import "./Home.css";
import Navbar from './Navbar';

export default function Home() {
  return (
    <div className="home-container">

<Navbar></Navbar>

{/* Home Content */}
      <div className="home-content text-center text-blue ">

        <h1>Welcome to Super Market</h1>
        <p> Order groceries easily from nearby retailers
          Here, you can explore a variety of groceries including fresh fruits,
           vegetables, dairy products, beverages, and other household items.
            this helps you to provide a simple, reliable, and time‑saving shopping experience, helping you get what you need quickly while supporting local retailers in your community.
        </p>
       
      </div>


 {/* Footer */}
      <footer className="footer text-white text-center"
                style={{ backgroundColor: "rgb(153, 133, 160)" }}>
        <p>© 2026 Super Market | All Rights Reserved</p>
      </footer>

    </div>
  )
}