import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { supabase } from "./supabaseClient";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    password: "",
    confirm_password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm_password) {
      alert("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      // 1️⃣ Create secure auth user
      const { data, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (authError) throw authError;

      // 2️⃣ Insert into users table using user_id (primary key)
      const { error: insertError } = await supabase
        .from("users")
        .insert([
          {
            user_id: data.user.id,   // ✅ match your primary key
            name: formData.fullname,
            email: formData.email,
            phone: formData.phone
          }
        ]);

      if (insertError) throw insertError;

      alert("Account Created Successfully!");

      localStorage.setItem(
        "user",
        JSON.stringify({
          email: formData.email,
          name: formData.fullname
        })
      );

      const from = location.state?.from || "/";
      const bookingData = location.state?.bookingData;
      
      if (bookingData) {
        navigate(from, { state: bookingData });
      } else {
        navigate(from);
      }

    } catch (error) {
      alert("Error creating account: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page-container">
      <div className="signup-overlay"></div>

      <div className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/events">Events</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="signup-container">
        <div className="signup-box">
          <h2>Create Account</h2>

          <form onSubmit={handleSubmit}>
            <div className="input-box">
              <label>Full Name</label>
              <input
                type="text"
                name="fullname"
                required
                value={formData.fullname}
                onChange={handleChange}
              />
            </div>

            <div className="input-box">
              <label>Email</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="input-box">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="input-box">
              <label>Password</label>
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="input-box">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirm_password"
                required
                value={formData.confirm_password}
                onChange={handleChange}
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Signing up..." : "Sign Up"}
            </button>

            <div className="login-link">
              Already have an account? <Link to="/login" state={location.state}>Login</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;