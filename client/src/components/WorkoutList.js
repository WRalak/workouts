import React, { useState, useEffect } from 'react';
import axios from 'axios';

const WorkoutList = () => {
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/workouts')
      .then(res => setWorkouts(res.data));
  }, []);

  const deleteWorkout = async (id) => {
    await axios.delete(`http://localhost:5000/api/workouts/${id}`);
    setWorkouts(workouts.filter(w => w._id !== id));
  };

  return (
    <ul>
      {workouts.map(workout => (
        <li key={workout._id}>
          {workout.description} - {workout.duration} mins on {new Date(workout.date).toLocaleDateString()}
          <button onClick={() => deleteWorkout(workout._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
};

export default WorkoutList;