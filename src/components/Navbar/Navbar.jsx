import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import './Navbar.css';

const Navbar = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  return (
    <motion.nav 
      className={`navbar ${isScrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="nav-content">
        <motion.div 
          className="logo"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span onClick={() => scrollToSection('hero')}>AR</span>
        </motion.div>

        <div className="nav-right">
          <ul className={`nav-links ${isMenuOpen ? 'show' : ''}`}>
            <li>
              <motion.span
                onClick={() => scrollToSection('about')}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={activeSection === 'about' ? 'active' : ''}
              >
                About
              </motion.span>
            </li>
            <li>
              <motion.span
                onClick={() => scrollToSection('skills')}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={activeSection === 'skills' ? 'active' : ''}
              >
                Skills
              </motion.span>
            </li>
            <li>
              <motion.span
                onClick={() => scrollToSection('projects')}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={activeSection === 'projects' ? 'active' : ''}
              >
                Projects
              </motion.span>
            </li>
            <li>
              <motion.span
                onClick={() => scrollToSection('contact')}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={activeSection === 'contact' ? 'active' : ''}
              >
                Contact
              </motion.span>
            </li>
            <li className="theme-toggle-mobile">
              <motion.span
                onClick={toggleTheme}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="theme-btn"
              >
                <FontAwesomeIcon icon={theme === 'dark' ? faSun : faMoon} />
              </motion.span>
            </li>
          </ul>

          <motion.button
            className="theme-toggle-desktop"
            onClick={toggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FontAwesomeIcon icon={theme === 'dark' ? faSun : faMoon} />
          </motion.button>

          <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar; 