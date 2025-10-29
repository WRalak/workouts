import { Link } from 'react-router-dom';
import './Header.css';   // optional styling

const Header = () => (
  <header className="app-header">
    <h1>Fitness Tracker</h1>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/workouts">Workouts</Link>
      <Link to="/add">Add Workout</Link>
    </nav>
  </header>
);

export default Header;