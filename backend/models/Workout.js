const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
  exerciseName: { type: String, required: true },
  workoutType: { 
    type: String, 
    enum: ['Cardio', 'Strength', 'Yoga', 'Sports'], 
    required: true 
  },
  workoutDate: { type: Date, required: true },
  
  // Strength Fields
  sets: { type: Number, default: 0 },
  reps: { type: Number, default: 0 },
  weight: { type: Number, default: 0 },
  
  // Cardio Fields
  time: { type: Number, default: 0 }, // in minutes
  distance: { type: Number, default: 0 }, // in km
  incline: { type: Number, default: 0 },
  
  // Yoga Field
  intensity: { type: Number, default: 0 }, // Scale 1-10
  
  // Sports Field
  points: { type: Number, default: 0 }, 

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Workout', workoutSchema);