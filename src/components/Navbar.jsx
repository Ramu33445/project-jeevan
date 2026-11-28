import logo from "../assets/nep.png";
import "./Navbar.css";
import { ShieldCheck, Menu, Languages } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
  <img src={logo} alt="Project Jeevan Logo" />
  <span>JEEVAN</span>
</div>
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#dashboard">Dashboard</a>
        <a href="#map">Disaster Map</a>
        <a href="#guidelines">Safety Guidelines</a>
      </div>

      <div className="nav-actions">
        <button className="language-btn">
          <Languages size={18} />
          EN / नेपाली
        </button>

        <button className="menu-btn">
          <Menu size={22} />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
