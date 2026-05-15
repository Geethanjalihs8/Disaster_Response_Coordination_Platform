import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function AddResource({ onAdd }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [contact, setContact] = useState("");
  const [capacity, setCapacity] = useState("");
  const [status, setStatus] = useState("Available");
  const [disasterId, setDisasterId] = useState("");
  const [disasters, setDisasters] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/api/disasters")
      .then((res) => {
        const data = res.data;
        if (Array.isArray(data)) setDisasters(data);
        else if (data && Array.isArray(data.disasters)) setDisasters(data.disasters);
        else if (data && Array.isArray(data.data)) setDisasters(data.data);
        else setDisasters([]);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/resources", {
      name, type, location, contact,
      capacity: Number(capacity),   // ensure number not string
      status,
      disasterId: disasterId || null
    })
      .then(() => {
        toast.success("Resource added successfully!");
        setName(""); setType(""); setLocation("");
        setContact(""); setCapacity(""); setStatus("Available"); setDisasterId("");
        if (onAdd) onAdd();
        navigate("/resources");
      })
      .catch((err) => {
        console.error(err.response?.data);
        toast.error(err.response?.data?.error || "Failed to add resource!");
      });
  };

  return (
    <div className="add-page">
      <h1 className="page-title">Add New Resource</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Resource Name
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. City Hospital" required />
          </label>
          <label>
            Type
            <select value={type} onChange={(e) => setType(e.target.value)} required>
              <option value="">Select type</option>
              <option value="Shelter">🏠 Shelter</option>
              <option value="Hospital">🏥 Hospital</option>
              <option value="Food Camp">🍱 Food Camp</option>
              <option value="Rescue Team">🚒 Rescue Team</option>
            </select>
          </label>
          <label>
            Location
            <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. MG Road, Bengaluru" required />
          </label>
          <label>
            Contact Number
            <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="e.g. +91 98765 43210" required />
          </label>
          <label>
            Capacity (people)
            <input type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} placeholder="e.g. 200" required />
          </label>
          <label>
            Status
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Available">✅ Available</option>
              <option value="Full">🔴 Full</option>
              <option value="Closed">⛔ Closed</option>
            </select>
          </label>
          <label className="full-width">
            Link to Disaster (optional)
            <select value={disasterId} onChange={(e) => setDisasterId(e.target.value)}>
              <option value="">Not linked to any disaster</option>
              {disasters.map((d) => (
                <option key={d._id} value={d._id}>{d.name} — {d.location}</option>
              ))}
            </select>
          </label>
        </div>
        <button type="submit">➕ Add Resource</button>
      </form>
    </div>
  );
}

export default AddResource;