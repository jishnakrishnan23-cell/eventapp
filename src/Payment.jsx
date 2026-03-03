import React, { useState } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { events } from "./eventsData";
import { supabase } from "./supabaseClient";
import Reviews from "./Reviews";
import "./Payment.css";

function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const event = events.find((e) => e.id === id);
  
  const { selectedEssentials = [], totalPrice = event?.price || 0 } = location.state || {};

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' or 'gpay'

  if (!event) {
    return <div className="payment-container">Event not found!</div>;
  }

  const handlePayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const user = JSON.parse(localStorage.getItem("user"));
      
      // Save booking to Supabase
      const { error } = await supabase
        .from('production')
        .insert([
          {
            event_id: id,
            event_title: event.title,
            user_email: user?.email || "anonymous",
            total_price: totalPrice,
            essentials: selectedEssentials,
            booking_date: new Date().toISOString(),
            status: 'Pending'
          }
        ]);

      if (error) throw error;

      // Mock processing delay for UI
      setTimeout(() => {
        setIsProcessing(false);
        setPaymentDone(true);
      }, 1500);

    } catch (error) {
      alert("Error saving booking: " + error.message);
      setIsProcessing(false);
    }
  };

  if (paymentDone) {
    return (
      <div className="payment-success-wrapper">
        <div className="payment-success-container">
          <div className="success-card">
            <div className="success-icon">✔</div>
            <h1>Booking Confirmed!</h1>
            <p>You have successfully booked the <strong>{event.title}</strong>.</p>
            <div className="booking-summary-final">
              <h4>Selected Services & Preferences:</h4>
              <ul>
                {selectedEssentials.length > 0 ? (
                  selectedEssentials.map((item, i) => (
                    <li key={i}>
                      <strong>{item.name}:</strong> {item.option}
                    </li>
                  ))
                ) : (
                  <li>No additional services selected.</li>
                )}
              </ul>
              <p className="paid-amount">Total Paid: ₹{totalPrice.toLocaleString()}</p>
            </div>
            <button className="back-btn" onClick={() => navigate("/events")}>Done</button>
            <div className="feedback-prompt">
              <p>How was your booking experience?</p>
              <button 
                className="scroll-feedback-btn" 
                onClick={() => document.getElementById('feedback-section')?.scrollIntoView({behavior: 'smooth'})}
              >
                Leave Feedback ↓
              </button>
            </div>
          </div>
        </div>
        <div id="feedback-section" className="payment-feedback-section">
          <Reviews />
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page-container">
      <div className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/events">Events</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
      </div>

      <div className="payment-content">
        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-item">
            <span>Base {event.title} Service:</span>
            <span>₹{event.price.toLocaleString()}</span>
          </div>
          
          {selectedEssentials.length > 0 && (
            <div className="selected-essentials-summary">
              <p className="summary-subtitle">Your Custom Preferences:</p>
              {selectedEssentials.map((item, i) => (
                <div key={i} className="summary-item addon">
                  <div className="addon-info">
                    <span className="addon-name">{item.name}</span>
                    <span className="addon-option">Type: {item.option}</span>
                  </div>
                  <span>₹{item.price.toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}

          <div className="summary-item total">
            <span>Total Payable Amount:</span>
            <span>₹{totalPrice.toLocaleString()}</span>
          </div>
        </div>

        <div className="payment-form-card">
          <h2>Payment Method</h2>
          <div className="payment-method-toggle">
            <button 
              className={`method-btn ${paymentMethod === 'card' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('card')}
            >
              Credit/Debit Card
            </button>
            <button 
              className={`method-btn ${paymentMethod === 'gpay' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('gpay')}
            >
              Google Pay
            </button>
          </div>

          {paymentMethod === 'card' ? (
            <form onSubmit={handlePayment}>
              <div className="form-group">
                <label>Name on Card</label>
                <input type="text" placeholder="Full Name" required />
              </div>
              <div className="form-group">
                <label>Card Number</label>
                <input type="text" placeholder="0000 0000 0000 0000" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry</label>
                  <input type="text" placeholder="MM/YY" required />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input type="password" placeholder="***" required />
                </div>
              </div>
              <button type="submit" className="pay-btn" disabled={isProcessing}>
                {isProcessing ? "Processing Payment..." : `Confirm & Pay ₹${totalPrice.toLocaleString()}`}
              </button>
            </form>
          ) : (
            <div className="gpay-container">
              <p>Scan the QR code or click the button to pay with Google Pay</p>
              <div className="qr-placeholder">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=example-upi-id@gpay" alt="GPAY QR CODE" />
              </div>
              <button className="gpay-btn" onClick={handlePayment} disabled={isProcessing}>
                {isProcessing ? "Confirming..." : "Pay with GPay App"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Payment;