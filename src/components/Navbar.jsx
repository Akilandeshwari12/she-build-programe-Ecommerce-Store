
import { Link } from "react-router-dom";

function Navbar({ count }) {
  return (
    <nav className="navbar">
      <h2>My Store</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({count})</Link>
      </div>
    </nav>
  );
}

export default Navbar;
