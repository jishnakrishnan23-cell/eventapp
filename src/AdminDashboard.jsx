import React, { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [currentEvent, setCurrentEvent] = useState({ title: "", date: "", category: "", revenue: 0 });
  const [isEditing, setIsEditing] = useState(false);

  // Fetch data from Supabase
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch Bookings from 'production' table
      const { data: bookingsData, error: bookingsError } = await supabase
        .from('production')
        .select('*')
        .order('booking_date', { ascending: false });
      
      if (bookingsError) throw bookingsError;
      setBookings(bookingsData || []);

      // Fetch Users from 'users' table
      const { data: usersData, error: usersError } = await supabase
        .from('users')
        .select('*');
      
      if (usersError) throw usersError;
      setUsers(usersData || []);

      // Fetch Events from 'events' table
      const { data: eventsData, error: eventsError } = await supabase
        .from('events')
        .select('*')
        .order('date', { ascending: true });
      
      if (eventsError) throw eventsError;
      setEvents(eventsData || []);

    } catch (error) {
      console.error("Error fetching admin data:", error.message);
    } finally {
      setLoading(false);
    }
  };

  // Statistics calculated from real data
  const dbRevenue = bookings.reduce((sum, b) => sum + Number(b.total_price || 0), 0);
  const totalBookings = bookings.length;
  const totalUsers = users.length;

  const handleAddEvent = () => {
    setIsEditing(false);
    setCurrentEvent({ title: "", date: "", category: "", revenue: 0 });
    setShowModal(true);
  };

  const handleEditEvent = (event) => {
    setIsEditing(true);
    setCurrentEvent(event);
    setShowModal(true);
  };

  const handleDeleteEvent = async (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        const { error } = await supabase.from('events').delete().eq('id', id);
        if (error) throw error;
        setEvents(events.filter(ev => ev.id !== id));
      } catch (error) {
        alert("Error deleting event: " + error.message);
      }
    }
  };

  const handleSaveEvent = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        const { error } = await supabase
          .from('events')
          .update({
            title: currentEvent.title,
            date: currentEvent.date,
            category: currentEvent.category,
            revenue: currentEvent.revenue
          })
          .eq('id', currentEvent.id);
        
        if (error) throw error;
        setEvents(events.map(ev => ev.id === currentEvent.id ? currentEvent : ev));
      } else {
        const { data, error } = await supabase
          .from('events')
          .insert([
            {
              title: currentEvent.title,
              date: currentEvent.date,
              category: currentEvent.category,
              revenue: currentEvent.revenue
            }
          ])
          .select();
        
        if (error) throw error;
        if (data) setEvents([...events, data[0]]);
      }
      setShowModal(false);
    } catch (error) {
      alert("Error saving event: " + error.message);
    }
  };

  const handleDeleteUser = async (id, email) => {
    if (window.confirm(`Are you sure you want to remove user ${email}?`)) {
      try {
        const { error } = await supabase.from('users').delete().eq('email', email);
        if (error) throw error;
        setUsers(users.filter(u => u.email !== email));
      } catch (error) {
        alert("Error deleting user: " + error.message);
      }
    }
  };

  const updateBookingStatus = async (bookingId, newStatus) => {
    try {
      const { error } = await supabase
        .from('production')
        .update({ status: newStatus })
        .eq('id', bookingId);
      
      if (error) throw error;
      setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: newStatus } : b));
    } catch (error) {
      alert("Error updating status: " + error.message);
    }
  };

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <h2>Eventora Admin</h2>
        </div>
        <div className="sidebar-nav">
          <div className={`nav-item ${activeTab === "overview" ? "active" : ""}`} onClick={() => setActiveTab("overview")}>
            <span>Dashboard Overview</span>
          </div>
          <div className={`nav-item ${activeTab === "events" ? "active" : ""}`} onClick={() => setActiveTab("events")}>
            <span>Manage Events</span>
          </div>
          <div className={`nav-item ${activeTab === "bookings" ? "active" : ""}`} onClick={() => setActiveTab("bookings")}>
            <span>View Bookings</span>
          </div>
          <div className={`nav-item ${activeTab === "users" ? "active" : ""}`} onClick={() => setActiveTab("users")}>
            <span>Manage Users</span>
          </div>
        </div>
        <div className="nav-item" onClick={() => window.location.href = "/"}>
          <span>Back to Home</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="admin-content">
        <div className="content-header">
          <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
          {activeTab === "events" && (
            <button className="btn-add" onClick={handleAddEvent}>+ Add New Event</button>
          )}
          <button className="btn-refresh" onClick={fetchData} style={{marginLeft: '10px', padding: '8px 15px', borderRadius: '5px', border: 'none', cursor: 'pointer'}}>
            Refresh Data
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading database records...</div>
        ) : (
          <>
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <>
                <div className="stats-grid">
                  <div className="stat-card">
                    <h3>Total Bookings</h3>
                    <div className="value">{totalBookings}</div>
                  </div>
                  <div className="stat-card">
                    <h3>Total Users</h3>
                    <div className="value">{totalUsers}</div>
                  </div>
                  <div className="stat-card">
                    <h3>Total Revenue</h3>
                    <div className="value">₹{dbRevenue.toLocaleString()}</div>
                  </div>
                  <div className="stat-card">
                    <h3>Planned Events</h3>
                    <div className="value">{events.length}</div>
                  </div>
                </div>

                <div className="dashboard-section">
                  <div className="section-title-bar">
                    <h2>Recent Bookings (from Production)</h2>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>User Email</th>
                        <th>Event</th>
                        <th>Date</th>
                        <th>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.slice(0, 5).map((b, idx) => (
                        <tr key={idx}>
                          <td>{b.user_email}</td>
                          <td>{b.event_title}</td>
                          <td>{new Date(b.booking_date).toLocaleDateString()}</td>
                          <td>₹{b.total_price?.toLocaleString()}</td>
                        </tr>
                      ))}
                      {bookings.length === 0 && <tr><td colSpan="4">No bookings found in database.</td></tr>}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* Events Tab */}
            {activeTab === "events" && (
              <div className="dashboard-section">
                <table>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Date</th>
                      <th>Category</th>
                      <th>Revenue (Est.)</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map(ev => (
                      <tr key={ev.id}>
                        <td>{ev.title}</td>
                        <td>{ev.date}</td>
                        <td>{ev.category}</td>
                        <td>₹{ev.revenue.toLocaleString()}</td>
                        <td>
                          <button className="action-btn btn-edit" onClick={() => handleEditEvent(ev)}>Edit</button>
                          <button className="action-btn btn-delete" onClick={() => handleDeleteEvent(ev.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Bookings Tab */}
            {activeTab === "bookings" && (
              <div className="dashboard-section">
                <table>
                  <thead>
                    <tr>
                      <th>Booking Date</th>
                      <th>User Email</th>
                      <th>Event</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b, idx) => (
                      <tr key={idx}>
                        <td>{new Date(b.booking_date).toLocaleString()}</td>
                        <td>{b.user_email}</td>
                        <td>{b.event_title}</td>
                        <td>₹{b.total_price?.toLocaleString()}</td>
                        <td>
                          <span className={`status-badge ${b.status?.toLowerCase() || 'pending'}`}>
                            {b.status || 'Pending'}
                          </span>
                        </td>
                        <td>
                          <select 
                            className="status-select"
                            value={b.status || 'Pending'} 
                            onChange={(e) => updateBookingStatus(b.id, e.target.value)}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === "users" && (
              <div className="dashboard-section">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u, idx) => (
                      <tr key={idx}>
                        <td>{u.fullname}</td>
                        <td>{u.email}</td>
                        <td>{u.phone}</td>
                        <td>
                          <button className="action-btn btn-delete" onClick={() => handleDeleteUser(u.id, u.email)}>Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      {/* Event Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{isEditing ? "Edit Event" : "Add New Event"}</h2>
            <form onSubmit={handleSaveEvent}>
              <div className="form-group">
                <label>Event Title</label>
                <input type="text" value={currentEvent.title} required onChange={(e) => setCurrentEvent({...currentEvent, title: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input type="date" value={currentEvent.date} required onChange={(e) => setCurrentEvent({...currentEvent, date: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Category</label>
                <input type="text" value={currentEvent.category} required onChange={(e) => setCurrentEvent({...currentEvent, category: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Estimated Revenue (₹)</label>
                <input type="number" value={currentEvent.revenue} required onChange={(e) => setCurrentEvent({...currentEvent, revenue: e.target.value})} />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Event</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;