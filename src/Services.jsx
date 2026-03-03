import React from "react";
import { Link } from "react-router-dom";
import "./Services.css";

const services = [
  {
    title: "Catering",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80",
    description: "Delicious multi-cuisine menus including veg and non-veg options, snacks, and desserts served with elegance.",
    price: "Starts from ₹800/plate"
  },
  {
    title: "Photography",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    description: "Professional cinematic photography and videography to capture your precious moments forever.",
    price: "Starts from ₹40,000"
  },
  {
    title: "Decoration",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
    description: "Stunning floral and theme-based decorations customized for weddings, parties, and corporate events.",
    price: "Starts from ₹25,000"
  },
  {
    title: "DJ and Sound",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80",
    description: "High-quality sound systems and energetic DJs to keep the dance floor alive all night long.",
    price: "Starts from ₹15,000"
  },
  {
    title: "Stage Setup",
    image: "https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&w=800&q=80",
    description: "Grand stage designs and backdrops tailored to your event's theme and scale.",
    price: "Starts from ₹30,000"
  },
  {
    title: "Venue Booking",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80",
    description: "Exclusive access to premium hotels, banquet halls, and outdoor gardens at the best prices.",
    price: "Varies by Location"
  },
  {
    title: "Lighting",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
    description: "Ambiant and decorative lighting, including LED walls, spotlights, and fairy lights for a magical vibe.",
    price: "Starts from ₹10,000"
  }
];

function Services() {
  return (
    <div className="services-page-container">
      {/* Navbar */}
      <div className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/events">Events</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
      </div>

      {/* Header */}
      <div className="services-header">
        <h1>Our Premium Services</h1>
      </div>

      {/* Services Section */}
      <div className="services-section">
        <p style={{ fontSize: "18px", maxWidth: "800px", margin: "0 auto 40px auto" }}>
          We provide a wide range of professional event services to ensure your celebration is perfect in every way.
          Choose from our expertly managed services below.
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <img src={service.image} alt={service.title} className="service-image" />
              <div className="service-info">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-price">{service.price}</div>
              </div>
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

export default Services;
