import React from 'react';
import ProjectCard from '../components/ProjectCard';

function Projects() {
  const projectList = [
    {
      name: 'AI-Assisted Secure Coding Extension',
      date: '2026 - Present (Final Year Project)',
      description: 'Developed a VS Code extension with a Python backend for real-time code vulnerability detection and intelligent autocomplete suggestions using static analysis tools (Bandit, Semgrep) and ML models (CodeBERT).',
      technologies: ['VS Code API', 'Python', 'CodeBERT', 'Bandit', 'Semgrep', 'Machine Learning'],
      githubLink: 'https://github.com/mahmoudsidawi/secure-code-extension',
      liveLink: ''
    },
    {
      name: 'Restaurant POS Software',
      date: 'University Project',
      description: 'Designed and developed a Restaurant Point of Sale (POS) system that features a robust SQL database structure and implements a computer-vision face-recognition model for secure employee login.',
      technologies: ['Python', 'Face Recognition', 'SQLite', 'Database Design', 'GUI'],
      githubLink: 'https://github.com/mahmoudsidawi/restaurant-pos-system',
      liveLink: ''
    },
    {
      name: 'Laravel Fitness & E-Commerce Platform',
      date: 'University Project',
      description: 'A full-stack fitness platform allowing users to explore customized workout plans, buy products, and manage accounts. Utilized jQuery for interactive elements and Laravel Breeze for secure authentication.',
      technologies: ['PHP', 'Laravel', 'MySQL', 'Bootstrap', 'JavaScript', 'jQuery', 'Breeze'],
      githubLink: 'https://github.com/mahmoudsidawi/laravel-fitness-platform',
      liveLink: ''
    },
    {
      name: 'Classic Snake Game',
      date: 'University Project',
      description: 'Created an offline classic Snake game in Python applying strict Object-Oriented Programming (OOP) guidelines, custom collision boundaries, and coordinate movement algorithms.',
      technologies: ['Python', 'OOP', 'Algorithms', 'Game Loop'],
      githubLink: 'https://github.com/mahmoudsidawi/python-snake-game',
      liveLink: ''
    },
    {
      name: 'Simple Number Prediction Program',
      date: 'University Project',
      description: 'Developed an introductory number sequence prediction script using Python where the script checks historical sequences, identifies patterns, and projects subsequent values.',
      technologies: ['Python', 'Pattern Recognition', 'Math Algorithms'],
      githubLink: 'https://github.com/mahmoudsidawi/number-prediction-ai',
      liveLink: ''
    }
  ];

  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          A collection of my academic coursework, final year projects, and self-directed applications.
        </p>
        
        <div className="projects-grid">
          {projectList.map((project, idx) => (
            <ProjectCard
              key={idx}
              name={project.name}
              date={project.date}
              description={project.description}
              technologies={project.technologies}
              githubLink={project.githubLink}
              liveLink={project.liveLink}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
