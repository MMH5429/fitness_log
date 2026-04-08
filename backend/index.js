const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Workout = require('./models/Workout');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb+srv://mrinaalharihar:Mrinaal2904@cluster0.so8wo4a.mongodb.net/?appName=Cluster0')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

app.post('/api/workouts', async (req, res) => {
  try {
    const newWorkout = new Workout(req.body);
    const savedWorkout = await newWorkout.save();
    res.status(201).json(savedWorkout);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/workouts', async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type ? { workoutType: type } : {};
    const workouts = await Workout.find(filter).sort({ workoutDate: -1 });
    res.json(workouts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/workouts/prs', async (req, res) => {
  try {
    const prs = await Workout.aggregate([
      { $match: { workoutType: 'Strength' } },
      { $group: { _id: "$exerciseName", maxWeight: { $max: "$weight" } } },
      { $sort: { maxWeight: -1 } }
    ]);
    res.json(prs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/workouts/summary', async (req, res) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const summary = await Workout.aggregate([
      { $match: { workoutDate: { $gte: sevenDaysAgo } } },
      { $group: { 
          _id: "$workoutType", 
          totalWorkouts: { $sum: 1 },
          totalSets: { $sum: "$sets" }
      }}
    ]);
    res.json(summary);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app; // This is required for Vercel!