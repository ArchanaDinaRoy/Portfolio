import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faDownload } from '@fortawesome/free-solid-svg-icons';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = () => {
    const cvUrl = '/Archana_Resume.pdf';
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'Archana_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-content glass-effect">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="profile-image-container">
              <motion.img
                src="/picofme.png"
                alt="Archana Roy"
                className="profile-image"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <h1 className="neon-text">Archana Roy</h1>
            <h2>Full Stack Developer</h2>
            <p>Building digital experiences that matter</p>
            
            <div className="hero-buttons">
              <motion.button 
                className="neon-button"
                onClick={() => scrollToSection('contact')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Me
              </motion.button>
              <motion.button 
                className="neon-button"
                onClick={() => scrollToSection('projects')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Projects
              </motion.button>
              <motion.button 
                className="neon-button download-btn"
                onClick={handleDownloadCV}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FontAwesomeIcon icon={faDownload} className="download-icon" />
                Download CV
              </motion.button>
            </div>
            
            <div className="social-links">
              <motion.a
                href="https://github.com/ArchanaDinaRoy"
                target="_blank"
                rel="noopener noreferrer"
                className="neon-icon"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FontAwesomeIcon icon={faGithub} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/archana-roy-a7639a290/"
                target="_blank"
                rel="noopener noreferrer"
                className="neon-icon"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FontAwesomeIcon icon={faLinkedin} />
              </motion.a>
              <motion.a
                href="https://www.instagram.com/archu__roy/"
                target="_blank"
                rel="noopener noreferrer"
                className="neon-icon"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FontAwesomeIcon icon={faInstagram} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero; 