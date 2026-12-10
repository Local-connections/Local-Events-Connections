import { NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/inTownLogo.png";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header id="navbar">
      <div className="brand">
        <img className="navbarImage" src={logo} alt="inTown Events" />
        <div className="brandName">
          <h1>Town</h1>
          <span>Events</span>
        </div>
      </div>

      <button
        className="nav-menu-toggle"
        type="button"
        aria-controls="navlinks"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="nav-menu-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span>{menuOpen ? "Close" : "Menu"}</span>
      </button>

      <nav id="navlinks" className={menuOpen ? "navlinks-open" : ""} aria-label="Main navigation">
        <NavLink className="links" to="/" onClick={closeMenu}>
          Home
        </NavLink>
        {user ? (
          <>
            <NavLink className="links" to="/my-events" onClick={closeMenu}>
              My Events
            </NavLink>
            <NavLink className="links" to="/orders" onClick={closeMenu}>
              My Tickets
            </NavLink>
            <NavLink className="links" to="/account" onClick={closeMenu}>
              Profile
            </NavLink>
            <button className="nav-logout" type="button" onClick={() => { logout(); closeMenu(); }}>
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink className="links" to="/register" onClick={closeMenu}>
              Register
            </NavLink>
            <NavLink className="links" to="/login" onClick={closeMenu}>
              Login
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
