import React, { useEffect, useState } from "react";
import "./Home.css";

const images = [
  "https://images.unsplash.com/photo-1519741497674-611481863552",
  "https://images.unsplash.com/photo-1527529482837-4698179dc6ce",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30"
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
    <>
      {/* Navigation */}
      <div className="navbar">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/events">Events</a>
        <a href="/contact">Contact</a>
        <a href="/login">Login</a>
        <a href="/signup" className="signup-btn">Signup</a>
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

        <div className="overlay"></div>

        <div className="text">
          <h1>Event Management System</h1>
          <p>We Create Beautiful & Memorable Experiences</p>
          <a href="/events" className="btn">Explore Events</a>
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
      </div>
    </>
  );
}

export default Home;