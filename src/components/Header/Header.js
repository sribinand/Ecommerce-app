import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <Link to="/" style={{ textDecoration: "none", color: "#fff" }}>
        <h1>Techy Store</h1>
      </Link>

      <Link to="logout">
        <button className="logout-btn">LOG OUT</button>
      </Link>
    </header>
  );
}

export default Header;
