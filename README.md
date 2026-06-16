# Mahmoud Sidawi - Personal Portfolio Website

A clean, modern, and fully responsive personal portfolio website built with React and custom vanilla CSS. This website showcases my background, academic achievements, technologies, skills, and university projects in an organized single-page layout.

## 🚀 Features

- **About Me:** Highlights education at Rafik Hariri University and high school milestones.
- **Technologies & Tools:** Grid-based presentation of programming languages (Python, C#, C++, PHP), web stacks (React, Laravel, MySQL), and tools (Git, GitHub).
- **Core Skills:** Clean checklist dividing technical skills from collaborative/soft skills.
- **Projects Grid:** Showcases university and coursework projects with detailed tags, dates, descriptions, and source code links.
- **Interactive Contact Form:** A functional frontend-only contact form showing feedback/success states.
- **Responsive Navigation:** Smooth-scrolling anchor links with an interactive hamburger menu for mobile viewports.
- **Theme Support:** Supports both light and dark mode preferences set by the operating system.

## 🛠️ Technologies Used

- **Framework:** [React 18](https://react.dev/)
- **Build Tool:** [Vite](https://vite.dev/)
- **Styling:** Custom Vanilla CSS (featuring CSS Variables for color-scheme themes and grids for responsive layouts)
- **Icons:** Inline SVGs (No external icon packages required for lightweight, zero-dependency rendering)

## 📁 Project Structure

```
my-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx        # Navigation bar (mobile-responsive menu)
│   │   ├── Footer.jsx        # Footer with copyright and social profile links
│   │   └── ProjectCard.jsx    # Reusable card component for portfolio items
│   │
│   ├── sections/
│   │   ├── Hero.jsx          # Welcome section with professional taglines
│   │   ├── About.jsx         # Personal statement & education details
│   │   ├── Technologies.jsx  # Grid of technology badges & SVGs
│   │   ├── Skills.jsx        # Checklist of technical and collaborative strengths
│   │   ├── Projects.jsx      # Aggregated list of project cards
│   │   ├── HireMe.jsx        # Value proposition (why hire me)
│   │   └── Contact.jsx       # Contact form and contact details
│   │
│   ├── pages/
│   │   └── Home.jsx          # Combines all sections in chronological order
│   │
│   ├── App.jsx               # Renders Header, Home, and Footer
│   ├── main.jsx              # Entry point mounting React to index.html
│   ├── index.css             # Main responsive global stylesheet (variables, grids, layout)
│   └── App.css               # Empty placeholder style sheet
```

## 💻 How to Run the Project Locally

To run this project locally, ensure you have [Node.js](https://nodejs.org/) installed, and follow these steps:

1. **Clone or download the project** to your local computer.
2. Open your terminal and **navigate to the project folder**:
   ```bash
   cd my-portfolio
   ```
3. **Install the dependencies**:
   ```bash
   npm install
   ```
4. **Start the development server**:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to the local server URL (usually `http://localhost:5173`) to view the website.
