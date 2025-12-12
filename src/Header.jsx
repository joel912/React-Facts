import React from "react";
import logo from "./assets/react-logo.png";

function Header() {
  return (
    <header className="header">
      <img src={logo} width="200px" alt="React logo" style={{ backgroundColor: "transparent" }} />
      <h1 className="roro">REACT FACTS</h1>
      <nav>
        <ul className="nav-links">
          <li className="nav-list-items">Pricing</li>
          <li className="nav-list-items">About</li>
          <li className="nav-list-items">Contact</li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
