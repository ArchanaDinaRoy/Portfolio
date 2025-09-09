import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faExternalLinkAlt, faCode } from '@fortawesome/free-solid-svg-icons';
import './Projects.css';

const projectsData = [
  {
    title: 'Portfolio Website',
    description: 'Designed a responsive portfolio website using HTML, CSS, and JavaScript, ensuring 95% cross-browser compatibility and reducing load time by 20%. Optimized UI/UX with dynamic JS features for seamless navigation.',
    image: '/Projects/P01/Portfolio.png',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
    github: 'https://github.com/ArchanaDinaRoy',
    live: '#'
  },
  {
    title: '3D Calculator',
    description: 'Engineered a 3D calculator with HTML, CSS, and JavaScript, optimizing real-time arithmetic logic. Boosted user engagement by 25% across devices with intuitive UI design.',
    image: '/Projects/P03/3dCal.png',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/ArchanaDinaRoy',
    live: '/Projects/P03/3D_Calculator.html'
  },
  {
    title: 'Number Guessing Game',
    description: 'Built an interactive number guessing game with JavaScript, validating 50+ user inputs for real-time feedback. Enhanced DOM manipulation efficiency and responsive design principles.',
    image: '/Projects/P02/NumGuess.jpg',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/ArchanaDinaRoy',
    live: '/Projects/P02/Guess Number/Guess_number.html'
  }
];

const Projects = () => {
  const [imageErrors, setImageErrors] = useState({});

  const handleImageError = (projectTitle) => {
    setImageErrors(prev => ({
      ...prev,
      [projectTitle]: true
    }));
  };

  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="projects-content glass-effect">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid">
            {projectsData.map((project, index) => (
              <motion.div
                className="project-card"
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <div className="project-image">
                  {imageErrors[project.title] ? (
                    <div className="project-image-fallback">
                      <FontAwesomeIcon icon={faCode} />
                      <span>{project.title}</span>
                    </div>
                  ) : (
                    <img 
                      src={project.image} 
                      alt={project.title}
                      onError={() => handleImageError(project.title)}
                    />
                  )}
                  <div className="project-overlay">
                    <div className="project-links">
                      <motion.a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <FontAwesomeIcon icon={faGithub} />
                      </motion.a>
                      <motion.a 
                        href={project.live} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <FontAwesomeIcon icon={faExternalLinkAlt} />
                      </motion.a>
                    </div>
                  </div>
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tech">
                    {project.technologies.map(tech => (
                      <motion.span 
                        key={tech} 
                        className="tech-tag"
                        whileHover={{ scale: 1.1 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects; 