import React from "react";
import { Link } from "react-router-dom";

function Navbar() {

  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "#c62828",
    color: "white",
    fontFamily: "Arial",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
  };

  const logoStyle = {
    fontSize: "22px",
    fontWeight: "bold",
    letterSpacing: "1px"
  };

  const linkContainer = {
    listStyle: "none",
    display: "flex",
    gap: "25px"
  };

  const linkStyle = {
    textDecoration: "none",
    color: "white",
    fontSize: "16px"
  };

  const buttonStyle = {
    background: "white",
    color: "#c62828",
    border: "none",
    padding: "10px 18px",
    borderRadius: "25px",
    fontWeight: "bold",
    cursor: "pointer"
  };

  return (
    <nav style={navStyle}>

      <div style={logoStyle}>
        🩸 BloodConnect
      </div>

      <ul style={linkContainer}>
        <li><Link to="/" style={linkStyle}>Home</Link></li>
        <li><Link to="/register" style={linkStyle}>Register</Link></li>
        <li><Link to="/login" style={linkStyle}>Login</Link></li>
        <li><Link to="/donor-list" style={linkStyle}>Find Donor</Link></li>
        <li><Link to="/request-form" style={linkStyle}>Request Blood</Link></li>
      </ul>

      <button style={buttonStyle}>
        Donate Now
      </button>

    </nav>
  );
}

export default Navbar;