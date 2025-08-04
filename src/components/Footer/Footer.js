import React from "react";
import "./Footer.css";

function footer() {
  return (
    <footer className="footer">&copy;Techy {new Date().getFullYear()}</footer>
  );
}

export default footer;
