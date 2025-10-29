import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import WorkoutForm from './components/WorkoutForm';
import WorkoutList from './components/WorkoutList';

function App() {
  return (
    <Router>
      <div className="App">
        <h1>Fitness Workout Tracker</h1>
        <Routes>
          <Route path="/" element={<WorkoutList />} />
          <Route path="/add" element={<WorkoutForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;