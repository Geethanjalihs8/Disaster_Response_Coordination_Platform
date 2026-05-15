import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function AddDisaster({ onAdd }) {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/disasters", { name, location, description, severity })
      .then(() => {
        toast.success("Disaster added successfully!");
        setName(""); setLocation(""); setDescription(""); setSeverity("");
        onAdd();
      })
      .catch(() => toast.error("Failed to add disaster!"));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Add Disaster</h1>
      <div className="form-grid">
        <label>
          Name
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Flood" required />
        </label>
        <label>
          Location
          <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Bengaluru" required />
        </label>
        <label className="full-width">
          Description
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the disaster..." required />
        </label>
        <label className="full-width">
          Severity
          <select value={severity} onChange={(e) => setSeverity(e.target.value)} required>
            <option value="">Select severity</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>
      </div>
      <button type="submit">Add Disaster</button>
    </form>
  );
}

export default AddDisaster;