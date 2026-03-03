import React from "react";
import { Link } from "react-router-dom";
import { events } from "./eventsData";
import "./Events.css";

function Events() {
  return (
    <div className="events-page-container">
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
      <div className="header">
        <h1>Our Events</h1>
      </div>

      {/* Events Section */}
      <div className="section">
        <div className="event-container">
          {events.map((event, index) => (
            <div className="event-card" key={index}>
              <img src={event.image} alt={event.title} />
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <Link to={`/events/${event.id}`} className="btn">View Details</Link>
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

export default Events;