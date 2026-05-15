import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function DisasterList({ refresh }) {
  const [disasters, setDisasters] = useState([]);

  useEffect(() => { fetchDisasters(); }, [refresh]);

  const fetchDisasters = () => {
    axios.get("http://localhost:5000/api/disasters")
      .then((res) => setDisasters(res.data))
      .catch((err) => console.error(err));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/api/disasters/${id}`)
      .then(() => {
        setDisasters(disasters.filter((d) => d._id !== id));
        toast.success("Disaster deleted!");
      })
      .catch(() => toast.error("Failed to delete!"));
  };

  const getSeverityClass = (severity) => {
    const s = severity?.toLowerCase();
    if (s === "high") return "severity-high";
    if (s === "medium") return "severity-medium";
    return "severity-low";
  };

  return (
    <div>
      <div className="disaster-list-header">
        <h2>Disaster List</h2>
        <span className="disaster-count">{disasters.length} active</span>
      </div>

      {disasters.length === 0 ? (
        <div className="empty-state">
          <p>No disasters reported yet.</p>
        </div>
      ) : (
        <ul>
          {disasters.map((disaster) => (
            <li key={disaster._id}>
              <h2>{disaster.name}</h2>
              <div className="card-meta">
                <span className="meta-tag">📍 {disaster.location}</span>
                <span className="meta-tag">📅 {new Date(disaster.date).toLocaleDateString()}</span>
                <span className={`severity-badge ${getSeverityClass(disaster.severity)}`}>
                  {disaster.severity}
                </span>
              </div>
              <p>{disaster.description}</p>
              <div className="card-actions">
                <button className="delete-btn" onClick={() => handleDelete(disaster._id)}>
                  🗑 Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DisasterList;