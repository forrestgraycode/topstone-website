import "./footer.css";
import { FaPhoneAlt, FaMapMarkerAlt, FaDirections } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer-master-container">
      <div className="footer-content">

        <div className="footer-section">
          <h3 className="footer-title">Location</h3>

          <div className="footer-item">
            <FaMapMarkerAlt />
            <span>
              516 Griffin Rd<br />
              South Windsor, CT 06074
            </span>
          </div>

          <a
            href="https://www.google.com/maps/dir/?api=1&destination=516+Griffin+Rd+South+Windsor+CT+06074"
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            <FaDirections />
            Get Directions
          </a>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Contact</h3>

          <a href="tel:18606445077" className="footer-link">
            <FaPhoneAlt />
            (860) 644-5077
          </a>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Hours</h3>

          <div className="footer-hours">
            <div>Tuesday - Sunday: 11 AM – 9 PM</div>
            <div>Monday: 11 AM – 9 PM</div>
          </div>

          <div className="footer-hours-note">
            *Hours are subject to change based on weather conditions.<br />
            Closed during winter months.
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Three Seasons Cafe. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;