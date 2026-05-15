import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

function ResourceList({ refresh }) {
  const [resources, setResources] = useState([]);
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => { fetchResources(); }, [refresh]);

  const fetchResources = () => {
    axios.get("http://localhost:5000/api/resources")
      .then((res) => setResources(res.data))
      .catch((err) => console.error(err));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/api/resources/${id}`)
      .then(() => {
        setResources(resources.filter((r) => r._id !== id));
        toast.success("Resource deleted!");
      })
      .catch(() => toast.error("Failed to delete!"));
  };

  const getStatusClass = (status) => {
    if (status === "Available") return "status-resolved";
    if (status === "Full") return "status-active";
    return "status-monitoring";
  };

  const getTypeIcon = (type) => {
    if (type === "Shelter") return "🏠";
    if (type === "Hospital") return "🏥";
    if (type === "Food Camp") return "🍱";
    if (type === "Rescue Team") return "🚒";
    return "📦";
  };

  const filtered = resources.filter((r) => {
    const matchType = typeFilter === "All" || r.type === typeFilter;
    const matchStatus = statusFilter === "All" || r.status === statusFilter;
    const matchSearch = r.name?.toLowerCase().includes(search.toLowerCase()) ||
      r.location?.toLowerCase().includes(search.toLowerCase());
    return matchType && matchStatus && matchSearch;
  });

  const available = resources.filter((r) => r.status === "Available").length;
  const full = resources.filter((r) => r.status === "Full").length;
  const closed = resources.filter((r) => r.status === "Closed").length;

  return (
    <div>
      <div className="list-header">
        <h1 className="page-title">Resources</h1>
        <Link to="/add-resource" className="add-resource-btn">➕ Add Resource</Link>
      </div>

      <div className="resource-stats">
        <div className="res-stat available">
          <span className="res-stat-num">{available}</span>
          <span className="res-stat-label">Available</span>
        </div>
        <div className="res-stat full">
          <span className="res-stat-num">{full}</span>
          <span className="res-stat-label">Full</span>
        </div>
        <div className="res-stat closed">
          <span className="res-stat-num">{closed}</span>
          <span className="res-stat-label">Closed</span>
        </div>
        <div className="res-stat total-res">
          <span className="res-stat-num">{resources.length}</span>
          <span className="res-stat-label">Total</span>
        </div>
      </div>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="🔍 Search by name or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="All">All Types</option>
          <option value="Shelter">🏠 Shelter</option>
          <option value="Hospital">🏥 Hospital</option>
          <option value="Food Camp">🍱 Food Camp</option>
          <option value="Rescue Team">🚒 Rescue Team</option>
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option value="Available">Available</option>
          <option value="Full">Full</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p style={{fontSize:'32px', marginBottom:'12px'}}>📦</p>
          <p>No resources found.</p>
          <Link to="/add-resource" style={{color:'#e74c3c', fontWeight:600, marginTop:'12px', display:'inline-block'}}>
            + Add your first resource
          </Link>
        </div>
      ) : (
        <div className="resource-grid">
          {filtered.map((resource) => (
            <div key={resource._id} className="resource-card">
              <div className="resource-card-header">
                <span className="resource-type-icon">{getTypeIcon(resource.type)}</span>
                <div className="resource-card-title">
                  <h3>{resource.name}</h3>
                  <span className="resource-type-tag">{resource.type}</span>
                </div>
                <span className={`status-badge ${getStatusClass(resource.status)}`}>
                  {resource.status}
                </span>
              </div>
              <div className="resource-card-body">
                <div className="resource-detail">
                  <span>📍</span><span>{resource.location}</span>
                </div>
                <div className="resource-detail">
                  <span>📞</span><span>{resource.contact}</span>
                </div>
                <div className="resource-detail">
                  <span>👥</span><span>Capacity: {resource.capacity} people</span>
                </div>
                {resource.disasterId && (
                  <div className="resource-detail">
                    <span>🚨</span>
                    <span>Linked: {resource.disasterId.name}</span>
                  </div>
                )}
              </div>
              <div className="card-actions">
                <button className="delete-btn" onClick={() => handleDelete(resource._id)}>
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ResourceList;