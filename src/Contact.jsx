import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Contact.css";

function Contact() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    service: "",
    eventType: "",
    eventDate: "",
    guests: "",
    message: ""
  });

  // Pre-fill service if navigated from Services page with state
  useEffect(() => {
    if (location.state && location.state.selectedService) {
      setFormData(prev => ({ ...prev, service: location.state.selectedService }));
    }
  }, [location]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Enquiry Submitted:", formData);
    alert(`Thank you ${formData.fullname}! Your enquiry for ${formData.service || "our services"} has been received. We will contact you shortly.`);
    // Reset form after submission
    setFormData({
      fullname: "",
      email: "",
      phone: "",
      service: "",
      eventType: "",
      eventDate: "",
      guests: "",
      message: ""
    });
  };

  return (
    <div className="contact-page-container">
      <div className="contact-overlay"></div>

      {/* Navigation bar */}
      <div className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/events">Events</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
      </div>

      {/* Enquiry Form */}
      <div className="enquiry-container">
        <div className="enquiry-box">
          <h2>Send an Enquiry</h2>
          <p>Tell us about your event and we'll help you make it unforgettable.</p>
          
          <form onSubmit={handleSubmit} className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                name="fullname" 
                placeholder="Your Name" 
                required 
                value={formData.fullname}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" 
                name="email" 
                placeholder="Your Email" 
                required 
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input 
                type="tel" 
                name="phone" 
                placeholder="Your Phone" 
                required 
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Service Required</label>
              <select name="service" value={formData.service} onChange={handleChange} required>
                <option value="">Select a Service</option>
                <option value="Full Event Planning">Full Event Planning</option>
                <option value="Catering">Catering</option>
                <option value="Photography">Photography</option>
                <option value="Decoration">Decoration</option>
                <option value="DJ and Sound">DJ and Sound</option>
                <option value="Stage Setup">Stage Setup</option>
                <option value="Venue Booking">Venue Booking</option>
                <option value="Lighting">Lighting</option>
              </select>
            </div>

            <div className="form-group">
              <label>Event Type</label>
              <select name="eventType" value={formData.eventType} onChange={handleChange} required>
                <option value="">Select Event Type</option>
                <option value="Wedding">Wedding</option>
                <option value="Birthday">Birthday Party</option>
                <option value="Corporate">Corporate Event</option>
                <option value="Engagement">Engagement</option>
                <option value="Baby Shower">Baby Shower</option>
                <option value="Other">Other Celebration</option>
              </select>
            </div>

            <div className="form-group">
              <label>Event Date</label>
              <input 
                type="date" 
                name="eventDate" 
                required 
                value={formData.eventDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Estimated Guests</label>
              <input 
                type="number" 
                name="guests" 
                placeholder="Approx. Count" 
                value={formData.guests}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              {/* Spacer for layout */}
            </div>

            <div className="form-group full-width">
              <label>Message / Special Requirements</label>
              <textarea 
                name="message" 
                placeholder="Tell us more about your vision..." 
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <div className="form-group full-width">
              <button type="submit" className="submit-btn">Submit Enquiry</button>
            </div>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="footer">
        <p>© 2026 Eventora Event Management System | All Rights Reserved</p>
      </div>
    </div>
  );
}

export default Contact;
