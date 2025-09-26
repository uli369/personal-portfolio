/*
  File: Home.jsx
  Student: Ulises Arcentales
  Student ID: 301142094
  Date: 2025-09-25
  Description: Home page with welcome message and mission statement.
*/

import { Link } from 'react-router-dom'

function Home() {
  return (
    <section>
      <h1>Welcome</h1>
      <p>Hello, I'm Ulises Arcentales. Thanks for visiting my portfolio.</p>

      <h2>Mission</h2>
      <p>I like creating simple projects that are clear and help me learn step by step.</p>

      <p>
        <Link to="/about" className="btn">About Me</Link>
      </p>
    </section>
  )
}

export default Home
