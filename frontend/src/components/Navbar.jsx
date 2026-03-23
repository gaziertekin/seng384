import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Full-Stack Web Application</p>
        <h1>Person Management System</h1>
      </div>

      <nav className="navlinks">
        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
          Registration
        </NavLink>
        <NavLink to="/people" className={({ isActive }) => isActive ? "active" : ""}>
          People List
        </NavLink>
        <NavLink to="/status" className={({ isActive }) => isActive ? "active" : ""}>
          Status
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
