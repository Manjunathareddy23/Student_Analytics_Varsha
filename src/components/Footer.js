import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>
          Developed by <strong>Manjunatha Reddy</strong>
        </p>

        <div className="footer-links">
          <a
            href="https://linkedin.cohttps://www.linkedin.com/in/manjunatha-reddy-kummathi-6a3b94264/m"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:manjukummathi@gmail.com">
            Email
          </a>

          <a href="tel:+91 8464001960">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
