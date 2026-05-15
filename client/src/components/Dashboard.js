import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Dashboard({ refresh }) {
  const [disasters, setDisasters] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/disasters")
      .then((res) => setDisasters(res.data))
      .catch((err) => console.error(err));
  }, [refresh]);

  const total = disasters.length;
  const active = disasters.filter((d) => d.status === "Active").length;
  const resolved = disasters.filter((d) => d.status === "Resolved").length;
  const monitoring = disasters.filter((d) => d.status === "Monitoring").length;
  const highSeverity = disasters.filter((d) => d.severity === "High").length;

  const recent = [...disasters]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <div className="dashboard">
      <h1 className="page-title">Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card total">
          <span className="stat-number">{total}</span>
          <span className="stat-label">Total Disasters</span>
        </div>
        <div className="stat-card active">
          <span className="stat-number">{active}</span>
          <span className="stat-label">Active</span>
        </div>
        <div className="stat-card monitoring">
          <span className="stat-number">{monitoring}</span>
          <span className="stat-label">Monitoring</span>
        </div>
        <div className="stat-card resolved">
          <span className="stat-number">{resolved}</span>
          <span className="stat-label">Resolved</span>
        </div>
        <div className="stat-card high">
          <span className="stat-number">{highSeverity}</span>
          <span className="stat-label">High Severity</span>
        </div>
      </div>

      <div className="dashboard-bottom">
        <div className="recent-section">
          <h2>Recent Disasters</h2>
          {recent.length === 0 ? (
            <p className="empty-text">No disasters reported yet.</p>
          ) : (
            recent.map((d) => (
              <div key={d._id} className="recent-card">
                <div className="recent-info">
                  <strong>{d.name}</strong>
                  <span className="meta-tag">📍 {d.location}</span>
                </div>
                <div className="recent-badges">
                  <span className={`severity-badge severity-${d.severity?.toLowerCase()}`}>{d.severity}</span>
                  <span className={`status-badge status-${d.status?.toLowerCase()}`}>{d.status || "Active"}</span>
                </div>
              </div>
            ))
          )}
          <Link to="/disasters" className="view-all-btn">View All Disasters →</Link>
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <Link to="/add" className="action-btn">🚨 Report New Disaster</Link>
          <Link to="/disasters" className="action-btn secondary">📋 Manage Disasters</Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;