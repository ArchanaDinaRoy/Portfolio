import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode, faCertificate, faUserGear, faLaptopCode } from '@fortawesome/free-solid-svg-icons';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <motion.div
          className="about-content glass-effect"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">About Me</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                Hello! I'm Archana Roy, a passionate Programmer Analyst and Software Engineer pursuing B.Tech in Computer Science and Engineering. I specialize in creating innovative solutions through coding and problem-solving in diverse technological environments.
              </p>
              <p>
                My expertise spans across web development and networking, backed by multiple Cisco certifications including CCNA, IT Essentials, and Cybersecurity. I combine my technical skills with strong leadership and problem-solving capabilities to deliver effective solutions.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-item">
                <FontAwesomeIcon icon={faLaptopCode} className="stat-icon" />
                <span className="stat-number">2+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat-item">
                <FontAwesomeIcon icon={faCode} className="stat-icon" />
                <span className="stat-number">5+</span>
                <span className="stat-label">Technologies</span>
              </div>
              <div className="stat-item">
                <FontAwesomeIcon icon={faCertificate} className="stat-icon" />
                <span className="stat-number">4+</span>
                <span className="stat-label">Certifications</span>
              </div>
              <div className="stat-item">
                <FontAwesomeIcon icon={faUserGear} className="stat-icon" />
                <span className="stat-number">4+</span>
                <span className="stat-label">Skills</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 