import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const images = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80"
];

function Home() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-page-container">
      {/* Navigation */}
      <div className="custom-navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/events">Events</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup" className="signup-btn">Signup</Link>
      </div>

      {/* Slideshow */}
      <div className="slideshow-container">
        {images.map((img, index) => (
          <div
            className="slides"
            key={index}
            style={{ display: index === slideIndex ? "block" : "none" }}
          >
            <img src={img} alt="event" />
          </div>
        ))}

        <div className="home-hero-overlay"></div>

        <div className="text">
          <h1>EVENTORA</h1>
          <p>We Create Beautiful & Memorable Experiences</p>
          <Link to="/events" className="custom-btn">Explore Events</Link>
        </div>
      </div>

      {/* About Section */}
      <div className="section">
        <h2>About Us</h2>
        <p>
          We organize weddings, birthdays, corporate events and more.
          Our professional team ensures every event is perfectly planned
          and beautifully executed.
        </p>
      </div>

      {/* Footer */}
      <div className="footer">
        <p>© 2026 Event Management System | All Rights Reserved</p>
        <p><Link to="/admin" style={{color: '#ff9800', fontSize: '14px'}}>Admin Dashboard</Link></p>
      </div>
    </div>
  );
}

export default Home;