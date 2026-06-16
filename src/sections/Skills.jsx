import React from 'react';

function Skills() {
  const technicalSkills = [
    'Component-based Frontend Development',
    'Responsive Web Design (Mobile-First)',
    'Object-Oriented Programming (OOP) in Python & C++',
    'Structured Database Design & Development',
    'API Integration Concepts & Routing',
    'Clean, Readable Code & Version Control (Git)'
  ];

  const professionalSkills = [
    'Analytical Thinking & Problem Solving',
    'Technical Coordination & Event Management (ACM)',
    'Academic Advising & Laboratory Assistance (TA)',
    'Effective Team Collaboration & Communication',
    'Independent & Fast Learning Mindset',
    'Work Ethics & Dependability'
  ];

  const checkIcon = (
    <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
    </svg>
  );

  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title">Core Skills</h2>
        <p className="section-subtitle">
          Key strengths and competencies I bring to any development environment.
        </p>
        
        <div className="skills-grid">
          {/* Technical Column */}
          <div className="skills-category">
            <h3 className="skills-category-title">
              Technical Strengths
            </h3>
            <div className="skills-list">
              {technicalSkills.map((skill, idx) => (
                <div key={idx} className="skills-item">
                  <span className="skills-check-icon">{checkIcon}</span>
                  <span className="skills-text">{skill}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Professional Column */}
          <div className="skills-category">
            <h3 className="skills-category-title">
              Collaborative &amp; Soft Skills
            </h3>
            <div className="skills-list">
              {professionalSkills.map((skill, idx) => (
                <div key={idx} className="skills-item">
                  <span className="skills-check-icon">{checkIcon}</span>
                  <span className="skills-text">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
