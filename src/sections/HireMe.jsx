import React from 'react';

function HireMe() {
  const values = [
    {
      title: 'Strong Learning Mindset',
      description: 'Proven ability to master new libraries and frameworks quickly, transitioning from Python and PHP to frontend systems like React with ease.',
      icon: (
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/>
        </svg>
      )
    },
    {
      title: 'Analytical Problem Solver',
      description: 'Trained to break down complex business problems and software specifications into modular, step-by-step programming tasks.',
      icon: (
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
        </svg>
      )
    },
    {
      title: 'Communication & Leadership',
      description: 'Elected Web Master for the ACM University Chapter and worked as a Teaching Assistant, demonstrating clear articulation and team coordination skills.',
      icon: (
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
        </svg>
      )
    },
    {
      title: 'Code Quality & Security Focus',
      description: 'Dedicated to writing neat, maintainable, and commented code. Hands-on experience checking secure code vulnerabilities using static analysis tools.',
      icon: (
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
        </svg>
      )
    }
  ];

  return (
    <section id="hireme">
      <div className="container">
        <h2 className="section-title">Why Hire Me?</h2>
        <p className="section-subtitle">
          What I bring to a professional developer position as a fresh, motivated talent.
        </p>
        
        <div className="hireme-grid">
          {values.map((val, idx) => (
            <div key={idx} className="hireme-card">
              <div className="hireme-icon">{val.icon}</div>
              <h3 className="hireme-card-title">{val.title}</h3>
              <p className="hireme-card-description">{val.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HireMe;
