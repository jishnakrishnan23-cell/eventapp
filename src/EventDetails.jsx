import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { events } from "./eventsData";
import "./EventDetails.css";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find((e) => e.id === id);

  const [selections, setSelections] = useState({});
  const [totalPrice, setTotalPrice] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("user"));

  useEffect(() => {
    if (event) {
      setTotalPrice(event.price);
      const initialSelections = {};
      event.essentials.forEach(ess => {
        initialSelections[ess.id] = {
          selected: false,
          options: ess.multiSelect ? [] : [ess.options[0]],
          name: ess.name,
          price: ess.price,
          multiSelect: ess.multiSelect
        };
      });
      setSelections(initialSelections);
    }
  }, [event]);

  const toggleEssential = (essId) => {
    setSelections(prev => {
      const isSelected = !prev[essId].selected;
      const updated = { ...prev, [essId]: { ...prev[essId], selected: isSelected } };
      
      if (isSelected && updated[essId].multiSelect && updated[essId].options.length === 0) {
        updated[essId].options = [event.essentials.find(e => e.id === essId).options[0]];
      }

      if (isSelected) setTotalPrice(p => p + prev[essId].price);
      else setTotalPrice(p => p - prev[essId].price);
      
      return updated;
    });
  };

  const handleOptionChange = (essId, option, isMulti) => {
    setSelections(prev => {
      const alreadySelected = prev[essId].selected;
      let newOptions;

      if (isMulti) {
        const currentOptions = prev[essId].options;
        if (currentOptions.includes(option)) {
          newOptions = currentOptions.filter(o => o !== option);
        } else {
          newOptions = [...currentOptions, option];
        }
      } else {
        newOptions = [option];
      }

      const updated = { 
        ...prev, 
        [essId]: { ...prev[essId], options: newOptions, selected: true } 
      };
      
      if (!alreadySelected) setTotalPrice(p => p + prev[essId].price);
      
      return updated;
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    alert("Logged out successfully!");
  };

  const handleBookNow = () => {
    const user = localStorage.getItem("user");
    const selectedList = Object.values(selections)
      .filter(s => s.selected && s.options.length > 0)
      .map(s => ({ name: s.name, option: s.options.join(", "), price: s.price }));

    const bookingData = { 
      selectedEssentials: selectedList, 
      totalPrice 
    };

    if (!user) {
      navigate("/login", { 
        state: { 
          from: `/payment/${event.id}`,
          bookingData: bookingData
        } 
      });
    } else {
      navigate(`/payment/${event.id}`, { 
        state: bookingData
      });
    }
  };

  if (!event) {
    return <div className="details-container">Event not found!</div>;
  }

  return (
    <div className="details-page-container">
      <div className="navbar">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>
        {isLoggedIn ? (
          <a href="#" onClick={handleLogout} className="logout-link">Logout</a>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>

      <div className="details-header">
        <h1>Customize Your {event.title}</h1>
      </div>

      <div className="details-content">
        <div className="details-main">
          <div className="details-image">
            <img src={event.image} alt={event.title} />
          </div>
          <div className="details-info">
            <h2>{event.title} Planning</h2>
            <p>{event.description}</p>
            <div className="booking-summary-card">
              <h3>Booking Summary</h3>
              <p>Base Fee: <span>₹{event.price.toLocaleString()}</span></p>
              {Object.values(selections).filter(s => s.selected && s.options.length > 0).map((s, i) => (
                <p key={i} className="summary-addon">
                  {s.name}: <span className="addon-opt-text">{s.options.join(", ")}</span> <span>₹{s.price.toLocaleString()}</span>
                </p>
              ))}
              <div className="final-total">
                <span>Total:</span>
                <span>₹{totalPrice.toLocaleString()}</span>
              </div>
              <button onClick={handleBookNow} className="book-now-btn">Proceed to Payment</button>
            </div>
          </div>
        </div>

        <div className="essentials-section">
          <h3>Available Services & Options:</h3>
          <p className="selection-hint">You can select multiple options where available (Checkboxes) or a single preference (Radio).</p>
          <div className="essentials-grid">
            {event.essentials.map((essential) => (
              <div 
                key={essential.id} 
                className={`essential-selection-card ${selections[essential.id]?.selected ? 'selected' : ''}`}
              >
                <div className="card-header" onClick={() => toggleEssential(essential.id)}>
                  <input 
                    type="checkbox" 
                    checked={!!selections[essential.id]?.selected}
                    onChange={() => {}} 
                  />
                  <h4>{essential.name}</h4>
                </div>
                
                <div className="options-container">
                  <p className="select-label">{essential.multiSelect ? "Select one or more:" : "Choose one preference:"}</p>
                  <div className="options-list-interactive">
                    {essential.options.map((option, optIndex) => (
                      <label key={optIndex} className="option-item" onClick={(e) => e.stopPropagation()}>
                        <input 
                          type={essential.multiSelect ? "checkbox" : "radio"}
                          name={`option-${essential.id}`}
                          value={option}
                          checked={selections[essential.id]?.options.includes(option)}
                          onChange={() => handleOptionChange(essential.id, option, essential.multiSelect)}
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="essential-price">+ ₹{essential.price.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="footer">
        <p>© 2026 Event Management System | All Rights Reserved</p>
      </div>
    </div>
  );
}
 
export default EventDetails;