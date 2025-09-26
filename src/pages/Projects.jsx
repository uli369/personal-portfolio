/*
  File: Projects.jsx
  Student: Ulises Arcentales
  Student ID: 301142094
  Date: 2025-09-25
  Description: Projects page with three project cards, images, and descriptions.
*/

import p1 from '../assets/p1.png'
import p2 from '../assets/p2.png'
import p3 from '../assets/p3.png'

function Projects() {
  return (
    <section>
      <h1>My Projects</h1>
      <div className="projects-grid">
        <div className="project-card">
          <img src={p1} alt="Project 1" />
          <h2>Project One</h2>
          <p>A simple starter project where I practiced basic React setup and styling.</p>
        </div>

        <div className="project-card">
          <img src={p2} alt="Project 2" />
          <h2>Project Two</h2>
          <p>A small app demonstrating React Router navigation across multiple pages.</p>
        </div>

        <div className="project-card">
          <img src={p3} alt="Project 3" />
          <h2>Project Three</h2>
          <p>A layout project where I explored using CSS grid and flexbox for design.</p>
        </div>
      </div>
    </section>
  )
}

export default Projects
