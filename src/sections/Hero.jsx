import React from 'react';

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-content">
        <p className="hero-welcome">Welcome to My Portfolio</p>
        <h1 className="hero-name">Mahmoud Sidawi</h1>
        <p className="hero-role">Computer Science Student &amp; Aspiring Web Developer</p>
        <p className="hero-summary">
          I am a passionate Computer Science student at Rafik Hariri University with a strong foundation 
          in software design, backend technologies, and modern web interfaces. As the web master for our 
          ACM University Chapter, I love bridging the gap between clean code, algorithms, and practical applications.
        </p>
        <div className="btn-group">
          <a href="#projects" className="btn btn-primary">
            View My Projects
          </a>
          <a href="#contact" className="btn btn-secondary">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
