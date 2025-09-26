/*
  File: AboutPage.jsx
  Student: Ulises Arcentales
  Student ID: 301142094
  Date: 2025-09-25
  Description: About page with legal name, bio, and resume link.
*/

function About() {
  return (
    <section>
      <h1>About Me</h1>
      <p><strong>Ulises Arcentales</strong> </p>
      <p>
        I am a Software Engineering Technology student at Centennial College. 
        I enjoy learning how to build clean and functional applications, and i use my projects as a away to practice problem solving and improve step by step.
      </p>

      <p>
        <a 
          href="/ResumeF2025.pdf" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn"
        >
          View My Resume
        </a>
      </p>
    </section>
  )
}

export default About
