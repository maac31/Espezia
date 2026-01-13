import { NavLink } from "react-router-dom";
import { useState } from "react";
import "../styles/navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">
          <NavLink
            to="/"
            className="logo"
            onClick={() => setMenuOpen(false)}
          >
            Espezia
          </NavLink>

          {/* Botón hamburguesa */}
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          {/* Links */}
          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            <NavLink
              to="/menu"
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Menú
            </NavLink>

            <NavLink to="/contacto" className="nav-link">
              Contáctanos
            </NavLink>


            <NavLink
              to="/nuestro-cafe"
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Nuestro Café
            </NavLink>


            <NavLink
              to="/ubicanos"
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Ubicanos
            </NavLink>

          </nav>
        </div>
      </header>

      {/* OVERLAY */}
      {menuOpen && (
        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </>
  );
}

export default Navbar;
