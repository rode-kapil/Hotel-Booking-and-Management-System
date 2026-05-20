import React from "react";
import { Link } from "react-router-dom";
import './Footer.css'

const FooterComponent = () => {
  return (
    <footer className="professional-footer">
      <div className="container py-5">
        <div className="row gy-4">

          <div className="col-12 col-md-6 col-lg-3">
            <h5 className="footer-title">DigitronStay Hotel</h5>
            <p className="footer-text">
              Experience luxury, comfort and premium hospitality.
              We provide world-class rooms and exceptional service
              for a memorable stay.
            </p>
          </div>

          <div className="col-6 col-md-3 col-lg-3">
            <h6 className="footer-heading">Quick Links</h6>
            <ul className="list-unstyled">
              <li><Link to="/home" className="footer-link">Home</Link></li>
              <li><Link to="/rooms" className="footer-link">Rooms</Link></li>
              <li><Link to="/find-booking" className="footer-link">Find Booking</Link></li>
              <li><Link to="/admin" className="footer-link">Admin</Link></li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-3">
            <h6 className="footer-heading">Contact Us</h6>
            <ul className="list-unstyled footer-text">
              <li>📍 Nagpur, India</li>
              <li>📞 +91 9595853181</li>
              <li>✉ info@digitronstay.com</li>
            </ul>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <h6 className="footer-heading">Our Services</h6>
            <ul className="list-unstyled footer-text">
              <li>Luxury Rooms</li>
              <li>24/7 Room Service</li>
              <li>Free WiFi</li>
              <li>Secure Parking</li>
            </ul>
          </div>

        </div>

        <hr className="footer-divider" />

        <div className="text-center copyright-text">
          © {new Date().getFullYear()} DigitronStay Hotel. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default FooterComponent;