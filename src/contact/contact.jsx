import React from "react";
import BlewmLogo from "../assets/blewmlogo.webp";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "./contact.css";

const contact = () => {
  return (
    <div className="contact-wrapper" id="contact-wrapper">
      <img src={BlewmLogo} alt="Blewm Logo" className="contact-logo" />

      <p className="contact-email">info@blewm.com</p>

      <div className="contact-socials">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="contact-icon">
          <FaFacebookF />
        </a>

        <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="contact-icon">
          <FaXTwitter />
        </a>

        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="contact-icon">
          <FaInstagram />
        </a>
      </div>
    </div>
  );
};

export default contact;
