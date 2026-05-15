import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import DisasterList from "./components/DisasterList";
import AddDisaster from "./components/AddDisaster";
import Dashboard from "./components/Dashboard";
import ResourceList from "./components/ResourceList";
import AddResource from "./components/AddResource";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function Navbar() {
  const location = useLocation();
  return (
    <nav className="navbar">
      <div className="navbar-brand">🚨 Disaster Management</div>
      <div className="navbar-links">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>Dashboard</Link>
        <Link to="/disasters" className={location.pathname === "/disasters" ? "active" : ""}>Disasters</Link>
        <Link to="/resources" className={location.pathname === "/resources" ? "active" : ""}>Resources</Link>
        <Link to="/add" className={location.pathname === "/add" ? "active" : ""}>+ Add Disaster</Link>
      </div>
    </nav>
  );
}

function App() {
  const [refresh, setRefresh] = useState(false);
  const [resourceRefresh, setResourceRefresh] = useState(false);
  const triggerRefresh = () => setRefresh((prev) => !prev);
  const triggerResourceRefresh = () => setResourceRefresh((prev) => !prev);

  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard refresh={refresh} />} />
            <Route path="/disasters" element={<DisasterList refresh={refresh} onDelete={triggerRefresh} />} />
            <Route path="/add" element={<AddDisaster onAdd={triggerRefresh} />} />
            <Route path="/resources" element={<ResourceList refresh={resourceRefresh} />} />
            <Route path="/add-resource" element={<AddResource onAdd={triggerResourceRefresh} />} />
          </Routes>
        </div>
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </Router>
  );
}

export default App;