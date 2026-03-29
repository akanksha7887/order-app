import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Navbar";
import "./About.css";

export default function About() {
  return (
    <div>

      {/* Navbar */}
      <Navbar />

      <div className="video-section mt-5">
  <video
    className="about-video"
    autoPlay
    loop
    muted
    playsInline
  >
    <source src="/img/animation.mp4" type="video/mp4" />
  </video>

  <div className="video-caption">
    <h3>Smart Grocery Shopping</h3>
    <p>Fresh products, fast delivery, and affordable prices.</p>
  </div>
</div>
      
      


      {/* Services Section */}
      <div className="container mt-5">

        <h2 className="text-center mb-4 service-title">Our Services</h2>

        <div className="row g-4">

          <div className="col-md-3">
            <div className="service-card card1">
              <h5>Fresh Products</h5>
              <p>
                We supply fresh fruits, vegetables and grocery products directly
                from trusted suppliers.
              </p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="service-card card2">
              <h5>Fast Delivery</h5>
              <p>
                Orders are delivered quickly to your doorstep through nearby
                retailers.
              </p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="service-card card3">
              <h5>Best Quality</h5>
              <p>
                We ensure premium quality grocery items for our customers every
                time.
              </p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="service-card card4">
              <h5>Affordable Prices</h5>
              <p>
                Grocery products are available at very reasonable and
                budget-friendly prices.
              </p>
            </div>
          </div>

        </div>

      </div>
<div className="container mt-5">
  <h2 className="text-center mb-4">How It Works</h2>

  <div className="row text-center">

    <div className="col-md-3 col-sm-6 mb-4">
      <div className="step-card">
        <div className="step-number">1</div>
        <h5>Select Products</h5>
        <p>Browse fresh groceries and daily essentials from our store.</p>
      </div>
    </div>

    <div className="col-md-3 col-sm-6 mb-4">
      <div className="step-card">
        <div className="step-number">2</div>
        <h5>Add to Cart</h5>
        <p>Choose the products you want and add them to your cart.</p>
      </div>
    </div>

    <div className="col-md-3 col-sm-6 mb-4">
      <div className="step-card">
        <div className="step-number">3</div>
        <h5>Place Order</h5>
        <p>Confirm your order easily with secure checkout.</p>
      </div>
    </div>

    <div className="col-md-3 col-sm-6 mb-4">
      <div className="step-card">
        <div className="step-number">4</div>
        <h5>Fast Delivery</h5>
        <p>Receive your groceries quickly at your doorstep.</p>
      </div>
    </div>

  </div>
</div>

 {/* Footer */}
      <footer className="footer text-white text-center"
                style={{ backgroundColor: "rgb(153, 133, 160)" }}>
        <p>© 2026 Super Market | All Rights Reserved</p>
      </footer>
    </div>
  );
}