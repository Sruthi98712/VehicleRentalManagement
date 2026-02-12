const express = require('express');
const router = express.Router();
const Vehicle = require('../models/Vehicle');

// Create a new vehicle
router.post('/', async (req, res) => {
  try {
    const v = new Vehicle(req.body);
    const saved = await v.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read: get all vehicles (supports optional ?available=true)
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.available !== undefined) {
      filter.available = req.query.available === 'true';
    }
    const vehicles = await Vehicle.find(filter).sort({ createdAt: -1 });
    res.json(vehicles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read single vehicle by id
router.get('/:id', async (req, res) => {
  try {
    const v = await Vehicle.findById(req.params.id);
    if (!v) return res.status(404).json({ error: 'Vehicle not found' });
    res.json(v);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update vehicle
router.put('/:id', async (req, res) => {
  try {
    const updated = await Vehicle.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'Vehicle not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete vehicle
router.delete('/:id', async (req, res) => {
  try {
    const removed = await Vehicle.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Vehicle not found' });
    res.json({ message: 'Vehicle deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
