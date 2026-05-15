const express = require("express");
const router = express.Router();
const Disaster = require("../models/Disaster");

// Get all disasters
router.get("/", async (req, res) => {
  try {
    const disasters = await Disaster.find();
    res.json(disasters);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a new disaster
router.post("/", async (req, res) => {
  const disaster = new Disaster({
    name: req.body.name,
    location: req.body.location,
    description: req.body.description,
    severity: req.body.severity,
    status: req.body.status || "Active",
  });
  try {
    const newDisaster = await disaster.save();
    res.status(201).json(newDisaster);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a disaster
router.put("/:id", async (req, res) => {
  try {
    const updated = await Disaster.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        location: req.body.location,
        description: req.body.description,
        severity: req.body.severity,
        status: req.body.status,
      },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a disaster
router.delete("/:id", async (req, res) => {
  try {
    await Disaster.findByIdAndDelete(req.params.id);
    res.json({ message: "Disaster deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;