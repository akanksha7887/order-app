
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

export default function Cart({ cart ,onRemove}) {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });
const [showPayment, setShowPayment] = useState(false);
const [currentOrder, setCurrentOrder] = useState(null);
const [loading, setLoading] = useState(false);
const [success, setSuccess] = useState(false);

const [card, setCard] = useState({
  number: "",
  expiry: "",
  cvv: ""
});
 const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  

  const handleCheckout = async () => {
    // if(!user.name||!user.email||!user.phone||!user.address){
    //   alert("please fill the all fields before checkout");
    //   return;
    // }
  const res = await axios.post(
    "http://localhost:8080/api/payment/create-order",
    { amount: totalAmount }
  );

  setCurrentOrder(res.data);
  setShowPayment(true);
};
  const handlePayment = async () => {
  setLoading(true);

  // fake delay (simulate real payment)
  setTimeout(async () => {
    await axios.post("http://localhost:8080/api/payment/success", {
      ...user,
      orderId: currentOrder.orderId,
      amount: totalAmount,
      items: cart
    });

    setLoading(false);
    setSuccess(true);

    // auto close after success
    setTimeout(() => {
      setShowPayment(false);
      setSuccess(false);
      alert("Payment Successful 🎉 Email Sent!");
    }, 2000);

  }, 1500);
};

  
  return (
  <div className="container py-5">

    <h2 className="mb-3">🛒 Your Cart</h2>

    {/* CART ITEMS */}
    {cart.length === 0 ? (
      <p className="text-muted">Cart is empty</p>
    ) : (
      cart.map((item, i) => (
        <div
    key={i}
    className="d-flex border rounded p-3 mb-3 shadow-sm align-items-center amazon-cart-card"
  >
    <img
      src={item.image}
      alt={item.name}
      style={{
        width: "90px",
        height: "90px",
        objectFit: "contain",
        marginRight: "15px",
      }}
    />

    <div style={{ flex: 1 }}>
      <h5>{item.name}</h5>

      <p className="text-muted small">
        ₹{item.price} × {item.qty}
      </p>

      <h5 className="text-success">₹{item.price * item.qty}</h5>
    </div>

    <div className="text-end">
      <button className="btn btn-outline-danger btn-sm"
      onClick={()=>onRemove(item.id)}>Remove</button>
    </div>
  </div>
      ))
    )}

    {/* TOTAL */}
    <h4 className="mt-3">Total: ₹{totalAmount}</h4>

    {/* USER FORM */}
    <div className="mt-3">
      <input
        className="form-control mb-2"
        placeholder="Name"
        onChange={e => setUser({ ...user, name: e.target.value })}
      />

      <input
        className="form-control mb-2"
        placeholder="Email"
        onChange={e => setUser({ ...user, email: e.target.value })}
      />

      <input
        className="form-control mb-2"
        placeholder="Phone"
        onChange={e => setUser({ ...user, phone: e.target.value })}
      />

      <textarea
        className="form-control mb-2"
        placeholder="Address"
        onChange={e => setUser({ ...user, address: e.target.value })}
      />
    </div>

    {/* CHECKOUT BUTTON */}
    <button
      className="btn btn-success mt-2"
      onClick={handleCheckout}
      disabled={cart.length === 0|| !user.name || !user.email || !user.phone || !user.address}
    >
      Checkout
    </button>

    {/* 💳 PAYMENT MODAL */}
    {showPayment && (
      <div className="payment-overlay">
        <div className="payment-modal">

          {!success ? (
            <>
              <h4>Razorpay</h4>
              <p className="text-muted small">
                Order: {currentOrder?.orderId}
              </p>

              <h3 className="text-success">
                ₹{currentOrder?.amount}
              </h3>

              <input
                className="form-control mb-2"
                placeholder="Card Number"
                maxLength="16"
                onChange={(e) =>
                  setCard({ ...card, number: e.target.value })
                }
              />

              <div className="d-flex gap-2">
                <input
                  className="form-control"
                  placeholder="MM/YY"
                  onChange={(e) =>
                    setCard({ ...card, expiry: e.target.value })
                  }
                />

                <input
                  className="form-control"
                  placeholder="CVV"
                  maxLength="3"
                  onChange={(e) =>
                    setCard({ ...card, cvv: e.target.value })
                  }
                />
              </div>

              <button
                className="btn btn-success w-100 mt-3 pay-btn"
                onClick={handlePayment}
                disabled={loading}
              >
                {loading ? "Processing..." : "Pay Now"}
              </button>

              <button
                className="btn btn-outline-secondary w-100 mt-2"
                onClick={() => setShowPayment(false)}
              >
                Cancel
              </button>
            </>
          ) : (
            <div className="success-box">
              <div className="checkmark">✔</div>
              <h4>Payment Successful</h4>
            </div>
          )}

        </div>
      </div>
    )}
  </div>
);
}