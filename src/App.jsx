import { useMemo, useState } from 'react'
import './index.css'

const projects = [
  {
    title: 'Automation Hub',
    category: 'Automation',
    description:
      'Built a centralized automation platform covering UI, API, and deployment workflows with intelligent execution tracking.',
    tags: ['Python', 'Selenium', 'API', 'Docker'],
  },
  {
    title: 'AI Test Assistant',
    category: 'AI',
    description:
      'Integrated an MCP server for intelligent test execution and automated decision-making across validation pipelines.',
    tags: ['AI', 'MCP', 'Python', 'Integration'],
  },
  {
    title: 'Deployment Validation Suite',
    category: 'Deployment',
    description:
      'Delivered end-to-end deployment validation for Nutanix-based VMs using CI/CD pipelines and automated system integration testing.',
    tags: ['CI/CD', 'Linux', 'Nutanix', 'Automation'],
  },
]

const skills = [
  'System integration testing',
  'Python automation',
  'Deployment validation',
  'CI/CD pipelines',
  'Linux administration',
  'Nutanix VM testing',
  'AI-enabled workflows',
]

const filters = ['All', 'Automation', 'AI', 'Deployment']

function App() {
  const [filter, setFilter] = useState('All')
  const filteredProjects = useMemo(
    () =>
      filter === 'All'
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  )

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">Aman Alam</div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="hero">
          <div className="hero-copy">
            <span className="eyebrow">Product Engineer · EdgeVerve Systems</span>
            <h1>Building Intelligent Automation Experiences</h1>
            <p>
              I’m a Product Engineer with ~2.8 years of experience in system
              integration testing, automation, and deployment validation. I build
              platforms that connect UI, API, and deployment workflows while
              integrating AI for smarter execution.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                View Projects
              </a>
              <a className="button secondary" href="/resume.pdf" download>
                Download Resume
              </a>
            </div>
          </div>
          <div className="hero-panel">
            <div className="panel-card">
              <h2>Experience</h2>
              <p>Product Engineer at EdgeVerve Systems</p>
              <span>2.8 years</span>
            </div>
            <div className="panel-card highlight-card">
              <h2>Core Focus</h2>
              <ul>
                <li>Automation platform design</li>
                <li>AI / MCP server integration</li>
                <li>CI/CD & deployment validation</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-header">
            <span className="section-number">01.</span>
            <h2>About</h2>
          </div>
          <div className="section-grid">
            <div>
              <p>
                I hope you’re doing well. I’m currently working as a Product
                Engineer at EdgeVerve Systems with ~2.8 years of experience in
                system integration testing, automation, and deployment validation.
              </p>
              <p>
                I’ve built a centralized automation platform covering UI, API,
                and deployment workflows, and also integrated AI (MCP server) for
                intelligent test execution. I have hands-on experience with
                Python automation, Linux, CI/CD pipelines, and testing on
                Nutanix-based VMs.
              </p>
              <p>
                I’ve applied for this role and would welcome the opportunity to
                discuss how my experience aligns with your team’s needs. Thank
                you for your consideration.
              </p>
              <a
                className="button outline"
                href="https://www.linkedin.com/in/md-aman-alam-17625b21b/"
                target="_blank"
              >
                Visit LinkedIn
              </a>
            </div>
            <div className="about-panel">
              <strong>Highlights</strong>
              <ul>
                <li>System integration testing across distributed platforms</li>
                <li>End-to-end automation for UI, API and deployment flows</li>
                <li>AI-assisted validation using MCP and intelligent workflows</li>
                <li>Linux and Nutanix-based VM testing with deployment pipelines</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-header">
            <span className="section-number">02.</span>
            <h2>Projects</h2>
          </div>
          <div className="filters">
            {filters.map((item) => (
              <button
                key={item}
                className={item === filter ? 'filter active' : 'filter'}
                onClick={() => setFilter(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-label">{project.category}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills" id="skills">
          <div className="section-header">
            <span className="section-number">03.</span>
            <h2>Skills</h2>
          </div>
          <div className="skill-grid">
            {skills.map((skill) => (
              <div key={skill} className="skill-pill">
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="section resume" id="resume">
          <div className="section-header">
            <span className="section-number">04.</span>
            <h2>Resume</h2>
          </div>
          <div className="resume-panel">
            <div>
              <h3>Download the full resume</h3>
              <p>
                Review the complete summary of my experience, projects, and
                technical skills in a ready-to-download format.
              </p>
              <a className="button primary" href="/resume.pdf" download>
                Download Resume
              </a>
            </div>
            <div className="resume-summary">
              <p>
                Experienced in building scalable automation platforms, validating
                deployments on Nutanix environments, and creating CI/CD-driven
                release workflows for modern product engineering teams.
              </p>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="section-header">
            <span className="section-number">05.</span>
            <h2>Contact</h2>
          </div>
          <div className="contact-panel">
            <div>
              <h3>Let's build something great.</h3>
              <p>
                I’m open to new opportunities and collaborations. Reach out if
                you’re looking for an engineer who can blend automation, testing,
                and AI into reliable delivery systems.
              </p>
            </div>
            <a className="button outline" href="mailto:mdaman@example.com">
              Email me
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>Built with React & Vite</span>
        <a href="https://www.linkedin.com/in/md-aman-alam-17625b21b/" target="_blank">
          LinkedIn
        </a>
      </footer>
    </div>
  )
}

export default App
