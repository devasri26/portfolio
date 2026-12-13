
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
          
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">
          <h4>Hello, I'm</h4>

          <h1>
            Devasri<span></span>
          </h1>

          <h2>Full Stack Developer</h2>

          <p>
            I'm a passionate developer interested in building creative, user-friendly and efficient web applications.
            I enjoy learning new technologies and improving my skills.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              View Projects
            </a>

            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/devasri.jpeg"
            alt="Devasri"
          />
        </div>

      </section>

      {/* ABOUT SECTION */}
      <section className="about" id="about">

        <h2 className="section-title">About Me</h2>

        <p className="section-subtitle">
          Get to know more about me
        </p>

        <div className="about-container">

          <div className="about-content">

            <p>
              I am a Computer Science and Engineering graduate
              passionate about technology and software development.
              I enjoy creating useful applications and exploring
              new technologies.
            </p>

            <p>
              I have experience working with frontend and backend
              technologies and enjoy turning ideas into practical
              digital solutions.
            </p>

            <p>
              My goal is to continuously improve my technical skills,
              gain industry experience and grow as a professional
              developer.
            </p>

            <a
              href="mailto:gdevasri26@gmail.com"
              className="btn"
            >
              Let's Connect
            </a>

          </div>

        </div>

      </section>

      {/* SKILLS SECTION */}
      <section className="skills" id="skills">

        <h2 className="section-title">My Skills</h2>

        <p className="section-subtitle">
          Technologies and tools I work with
        </p>

        <div className="skills-container">

          {/* FRONTEND */}
          <div className="skill-card">
            <h3>Frontend</h3>

            <div className="skill-items">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
            </div>
          </div>

          {/* BACKEND */}
          <div className="skill-card">
            <h3>Backend</h3>

            <div className="skill-items">
              <span>Node.js</span>
              <span>Express.js</span>
            </div>
          </div>

          {/* DATABASE */}
          <div className="skill-card">
            <h3>Database</h3>

            <div className="skill-items">
              <span>MySQL</span>
              <span>MongoDB</span>
            </div>
          </div>

          {/* LANGUAGES */}
          <div className="skill-card">
            <h3>Languages</h3>

            <div className="skill-items">
              <span>Java</span>
              <span>Python</span>
            </div>
          </div>

          {/* TOOLS */}
          <div className="skill-card">
            <h3>Tools</h3>

            <div className="skill-items">
              <span>Git</span>
              <span>GitHub</span>
            </div>
          </div>

        </div>

      </section>

      {/* PROJECTS SECTION */}
      <section className="projects" id="projects">

        <h2 className="section-title">My Projects</h2>

        <p className="section-subtitle">
          Some of my recent work
        </p>

        <div className="projects-container">

          <div className="project-card">
            <h3>LinkFlow AI</h3>

            <p>
              An AI-powered project designed to simplify
              and improve digital workflows through intelligent
              features and automation.
            </p>

            <a
              href="https://github.com/devasri26"
              target="_blank"
              rel="noreferrer"
            >
             
            </a>
          </div>

          <div className="project-card">
            <h3>Derisk AI</h3>

            <p>
              An AI-based project focused on identifying
              potential risks and providing intelligent
              insights to support better decisions.
            </p>

            <a
              href="https://github.com/devasri26"
              target="_blank"
              rel="noreferrer"
            >
             
            </a>
          </div>

        </div>

      </section>

      {/* EXPERIENCE SECTION */}
      <section className="experience" id="experience">

        <h2 className="section-title">Experience</h2>

        <p className="section-subtitle">
          My professional journey
        </p>

        <div className="experience-card">

          <h3>Full Stack Developer Intern</h3>

          <h4>AEX Xenora Technologies</h4>

          <p>
            Worked on application development and gained
            practical experience in web technologies,
            frontend development and backend concepts.
          </p>

        </div>

      </section>

      {/* CERTIFICATIONS SECTION */}
      <section className="certifications" id="certificates">

        <h2 className="section-title">Certifications</h2>

        <p className="section-subtitle">
          My learning achievements
        </p>

        <div className="certifications-container">

          <div className="certification-card">
            <h3>Cloud Computing</h3>
          </div>

          <div className="certification-card">
            <h3>Introduction to Internet of Things</h3>
          </div>

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section className="contact" id="contact">

        <h2 className="section-title">Get In Touch</h2>

        <p>
          Feel free to connect with me for opportunities
          and collaborations.
        </p>

        <div className="contact-links">

          <a href="mailto:gdevasri26@gmail.com">
            Email
          </a>

          <a
            href="https://github.com/devasri26"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/devasri26/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

        </div>

      </section>

      

    </div>
  )
}

export default App
