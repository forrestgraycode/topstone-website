import { useState } from "react";
import { Link } from "react-router-dom";
import { FaFacebookSquare, FaPhoneAlt, FaBars, FaTimes } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="header-wrapper">
      <div className="header-master-container">
        <div className="header-title">Three Seasons Cafe</div>

        <div className="header-menu desktop-menu">
          <Link className="header-link" to="/">
            Home
          </Link>
          <Link className="header-link" to="/menu">
            Menu
          </Link>
          <Link className="header-link" to="/events">
            Events
          </Link>
          {/* <Link className="header-link" to="/gallery">
            Gallery
          </Link> */}
          <Link className="header-link" to="/faq">
            FAQ
          </Link>
        </div>

        <div className="header-socials desktop-socials">
          <a href="https://www.facebook.com/ThreeSeasonsCafeCT">
            <FaFacebookSquare />
          </a>
          <a href="mailto:Threeseasonscafect@gmail.com">
            <MdEmail />
          </a>
          <a href="tel:8606445077">
            <FaPhoneAlt />
          </a>
        </div>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <div className={`mobile-dropdown-menu ${menuOpen ? "open" : ""}`}>
        <Link className="mobile-header-link" to="/" onClick={closeMenu}>
          Home
        </Link>
        <Link className="mobile-header-link" to="/menu" onClick={closeMenu}>
          Menu
        </Link>
        <Link className="mobile-header-link" to="/events" onClick={closeMenu}>
          Events
        </Link>
        {/* <Link className="mobile-header-link" to="/gallery" onClick={closeMenu}>
          Gallery
        </Link> */}
        <Link className="mobile-header-link" to="/faq" onClick={closeMenu}>
          FAQ
        </Link>

        <div className="mobile-header-socials">
          <a href="https://www.facebook.com/ThreeSeasonsCafeCT">
            <FaFacebookSquare />
          </a>
          <a href="mailto:Threeseasonscafect@gmail.com">
            <MdEmail />
          </a>
          <a href="tel:8606445077">
            <FaPhoneAlt />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
