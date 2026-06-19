import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar({ token, user, onLogout }) {
  const navigate = useNavigate();

  function handleLogout() {
    onLogout();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <Link className="navbar-brand" to={token ? "/dashboard" : "/login"}>
        Student To-Do
      </Link>

      <nav className="navbar-links" aria-label="Main navigation">
        {token ? (
          <>
            <span className="navbar-user">Hi, {user?.name || "Student"}</span>
            <NavLink className="navbar-link" to="/dashboard">
              Dashboard
            </NavLink>
            <button className="button button-secondary" type="button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink className="navbar-link" to="/login">
              Login
            </NavLink>
            <NavLink className="navbar-link" to="/register">
              Register
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
