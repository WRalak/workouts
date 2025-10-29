import React, { useState } from 'react';
import axios from 'axios';

const WorkoutForm = () => {
  const [formData, setFormData] = useState({ username: '', description: '', duration: 0, date: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/workouts', formData);
    // Redirect or update list
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Username" onChange={(e) => setFormData({...formData, username: e.target.value})} />
      <input placeholder="Description" onChange={(e) => setFormData({...formData, description: e.target.value})} />
      <input type="number" placeholder="Duration (minutes)" onChange={(e) => setFormData({...formData, duration: e.target.value})} />
      <input type="date" onChange={(e) => setFormData({...formData, date: e.target.value})} />
      <button type="submit">Add Workout</button>
    </form>
  );
};

export default WorkoutForm;