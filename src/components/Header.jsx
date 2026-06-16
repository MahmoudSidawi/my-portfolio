import React, { useState } from 'react';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header-nav">
      <div className="nav-container">
        <a href="#home" className="logo">
          Mahmoud Sidawi
        </a>

        {/* Hamburger Menu Button for Mobile */}
        <button 
          className="menu-btn" 
          onClick={toggleMenu} 
          aria-label="Toggle Navigation Menu"
          aria-expanded={isMenuOpen}
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            {isMenuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </>
            )}
          </svg>
        </button>

        {/* Navigation Links */}
        <nav className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <a href="#home" className="nav-link" onClick={handleLinkClick}>Home</a>
          <a href="#about" className="nav-link" onClick={handleLinkClick}>About Me</a>
          <a href="#skills" className="nav-link" onClick={handleLinkClick}>Skills & Tech</a>
          <a href="#projects" className="nav-link" onClick={handleLinkClick}>Projects</a>
          <a href="#hireme" className="nav-link" onClick={handleLinkClick}>Why Hire Me</a>
          <a href="#contact" className="nav-link" onClick={handleLinkClick}>Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
