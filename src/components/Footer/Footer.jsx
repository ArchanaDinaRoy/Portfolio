import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGithub,
  faLinkedin,
  faInstagram
} from '@fortawesome/free-brands-svg-icons';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="social-links">
          <a href="https://github.com/ArchanaDinaRoy" target="_blank" rel="noopener noreferrer" className="neon-link">
            <FontAwesomeIcon icon={faGithub} />
          </a>
          <a href="https://www.linkedin.com/in/archana-roy-a7639a290/" target="_blank" rel="noopener noreferrer" className="neon-link">
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          <a href="https://www.instagram.com/archu__roy/" target="_blank" rel="noopener noreferrer" className="neon-link">
            <FontAwesomeIcon icon={faInstagram} />
          </a>
        </div>
        <p className="copyright">
          © {new Date().getFullYear()} Archana Roy. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer; 