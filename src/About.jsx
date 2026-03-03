import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

const cards = [
  {
    title: "Our Vision",
    description:
      "To become the leading event management service by delivering innovative and memorable event experiences."
  },
  {
    title: "Our Mission",
    description:
      "To provide high-quality event planning services with professionalism, creativity, and customer satisfaction."
  },
  {
    title: "Why Choose Us?",
    description:
      "Experienced team, affordable packages, creative ideas, and complete event solutions under one roof."
  }
];

function About() {
  return (
    <div className="about-page-container">
      {/* Navigation */}
      <div className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/events">Events</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
      </div>

      {/* Header */}
      <div className="header">
        <h1>About Us</h1>
      </div>

      {/* About Section */}
      <div className="section">
        <h2>Who We Are</h2>
        <p>
          Event Management System is a professional event planning platform
          dedicated to organizing weddings, birthdays, corporate events,
          college fests, and cultural programs. Our mission is to create
          unforgettable experiences with perfect planning and execution.
        </p>

        <div className="card-container">
          {cards.map((card, index) => (
            <div className="card" key={index}>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="footer">
        <p>© 2026 Event Management System | All Rights Reserved</p>
      </div>
    </div>
  );
}

export default About;