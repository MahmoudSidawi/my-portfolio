import React from 'react';

function About() {
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          A brief look into my academic path, motivation, and growth as a programmer.
        </p>
        
        <div className="about-grid">
          {/* Personal Journey Column */}
          <div className="about-details">
            <h3>Who I Am</h3>
            <p style={{ marginTop: '1rem' }}>
              I am currently pursuing a Bachelor’s degree in Computer Science at Rafik Hariri University. 
              My journey in computing started with a curiosity about how systems run under the hood, which quickly 
              evolved into a passion for writing clean, structured code and solving complex computational logic.
            </p>
            <p>
              I believe in continuous self-improvement and practical learning. Whether working as a web master 
              coordinating workshops for the Association for Computing Machinery (ACM), helping peers as a teaching 
              assistant in computer laboratories, or building my own personal applications, I always strive to 
              write maintainable, high-quality code.
            </p>
            <p>
              My goal is to become a versatile Software Engineer who can design reliable systems that solve real-world 
              problems, blending frontend simplicity with solid backend architecture.
            </p>
          </div>
          
          {/* Education Column */}
          <div className="about-education">
            <h3>Education</h3>
            <div style={{ marginTop: '1.5rem' }}>
              
              {/* College Card */}
              <div className="education-card">
                <div className="education-header">
                  <span className="education-title">Bachelor’s Degree in Computer Science</span>
                  <span className="education-date">2023 – Present</span>
                </div>
                <div className="education-school">Rafik Hariri University - Meshref, Lebanon</div>
                <span className="education-badge">Dean's Honor List</span>
              </div>
              
              {/* High School Card */}
              <div className="education-card">
                <div className="education-header">
                  <span className="education-title">Lebanese Bachelorette in Life Sciences</span>
                  <span className="education-date">2021 – 2023</span>
                </div>
                <div className="education-school">Bissan High School - Lebanon</div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
