const express = require('express');
const router = express.Router();
const Workout = require('../models/Workout');

// Get all workouts
router.get('/', async (req, res) => {
  const workouts = await Workout.find();
  res.json(workouts);
});

// Add a workout
router.post('/', async (req, res) => {
  const workout = new Workout(req.body);
  await workout.save();
  res.json(workout);
});

// Delete a workout
router.delete('/:id', async (req, res) => {
  await Workout.findByIdAndDelete(req.params.id);
  res.json({ message: 'Workout deleted' });
});

module.exports = router;