import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import Signup from "./Signup";
import About from "./About";
import Events from "./Events";
import Services from "./Services";
import Contact from "./Contact";
import AdminDashboard from "./AdminDashboard";
import EventDetails from "./EventDetails";
import Payment from "./Payment";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/payment/:id" element={<Payment />} />
      </Routes>
    </Router>
  );
}

export default App;