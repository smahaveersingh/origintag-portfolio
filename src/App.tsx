import { useEffect, useRef, useState } from 'react'
import './App.css'

type NavItem = {
  id: string
  label: string
}

type ExperienceItem = {
  role: string
  company: string
  period: string
  description: string
  achievements: string[]
  skills: string[]
  link?: string
}

type Project = {
  name: string
  description: string
  tags: string[]
  liveUrl?: string
  repoUrl?: string
  highlight?: string
}

type SocialLink = {
  label: string
  url: string
}

const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Highlights' },
  { id: 'contact', label: 'Contact' },
]

const experience: ExperienceItem[] = [
  {
    role: 'Tech Support Expert – Level 1 (Datto RMM Support)',
    company: 'Kaseya',
    period: 'Jul 2024 — Nov 2025',
    description:
      'Deliver front-line Datto RMM support for MSP and enterprise partners, focusing on remote monitoring, automated patching, and secure endpoint management.',
    achievements: [
      'Resolve complex cases covering agent deployment, policy configuration, and integrations with Microsoft 365 and Windows Server.',
      'Diagnose TCP/IP, DNS, DHCP, and VPN incidents impacting remote connectivity and system performance.',
      'Strengthen security posture by advising on MDM, endpoint protection, and patch compliance best practices.',
      'Document recurring issues and mitigations to accelerate case handling across the global support team.',
    ],
    skills: ['Datto RMM', 'Patch Management', 'Microsoft 365', 'Windows Server', 'Endpoint Security'],
  },
  {
    role: 'Information Technology Support Engineer',
    company: 'Bar One Racing',
    period: 'Aug 2023 — Feb 2024',
    description:
      'Maintained multi-site IT operations across retail locations, ensuring reliable desktops, servers, and point-of-sale systems.',
    achievements: [
      'Administered Microsoft 365 and Active Directory accounts, permissions, and security groups for retail and HQ users.',
      'Troubleshot network, VPN, and hardware issues to minimize downtime for on-site teams.',
      'Deployed and monitored endpoint protection and MDM tooling to safeguard devices and data.',
      'Applied access control and update policies to keep systems compliant with security standards.',
    ],
    skills: ['Active Directory', 'Azure AD', 'Networking', 'Endpoint Management', 'Incident Response'],
  },
  {
    role: 'Junior Software Developer (Internship)',
    company: 'Obelisk',
    period: 'Jan 2021 — Dec 2022',
    description:
      'Built internal applications that connect field staff with core business systems while strengthening automation skills.',
    achievements: [
      'Developed a React Native time-management app for field workers with secure authentication and API integrations.',
      'Collaborated with backend engineers to deliver reliable data sync workflows and monitoring.',
      'Debugged complex integration issues to improve deployment stability and user trust.',
    ],
    skills: ['React Native', 'TypeScript', 'REST APIs', 'Authentication', 'Debugging'],
  },
  {
    role: 'President',
    company: 'Erasmus Student Network (ESN DKIT)',
    period: 'Apr 2019 — Aug 2023',
    description:
      'Led a multicultural student organization supporting international exchange participants through events, mentorship, and advocacy.',
    achievements: [
      'Coordinated cross-functional volunteer teams, budgets, and sponsorships for campus-wide programs.',
      'Cultivated communication and team leadership skills transferable to fast-paced IT environments.',
    ],
    skills: ['Leadership', 'Stakeholder Management', 'Budgeting'],
  },
]

const projects: Project[] = [
  {
    name: 'Datto RMM Case Playbook',
    description:
      'Created living documentation to capture recurring Datto RMM incidents, recommended diagnostics, and proven fixes for MSP partners.',
    tags: ['Knowledge Base', 'Remote Monitoring', 'Process Improvement'],
    highlight: 'Improved first-contact resolution and reduced repeat escalations.',
  },
  {
    name: 'Retail Site Network Hardening',
    description:
      'Standardized VPN, firewall, and endpoint settings across Bar One Racing locations to enhance uptime and security compliance.',
    tags: ['Networking', 'Endpoint Security', 'Policy Management'],
    highlight: 'Minimized outages across 20+ devices while meeting audit requirements.',
  },
  {
    name: 'Field Workforce Time App',
    description:
      'Designed and shipped a React Native application enabling Obelisk field teams to log work, sync hours, and view approvals in real time.',
    tags: ['React Native', 'REST APIs', 'Authentication'],
    highlight: 'Delivered accurate time tracking and streamlined reporting for supervisors.',
  },
]

const socialLinks: SocialLink[] = [
  { label: 'Email', url: 'mailto:hello@origintag.com' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/mahaveer-singh-439830169/' },
]

const skillHighlights = [
  'Remote monitoring and endpoint lifecycle management',
  'Microsoft 365, Azure AD, and Windows Server administration',
  'Networking fundamentals: TCP/IP, DNS, DHCP, VPN',
  'Security-first support with MFA, patching, and access controls',
]

function App() {
  const [isNavOpen, setIsNavOpen] = useState(false)

  const previousOverflow = useRef<string>('')
  const glowAnimation = useRef<number | null>(null)

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth > 860) {
        setIsNavOpen(false)
      }
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsNavOpen(false)
      }
    }

    window.addEventListener('resize', closeOnResize)
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      window.removeEventListener('resize', closeOnResize)
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  useEffect(() => {
    if (isNavOpen) {
      previousOverflow.current = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = previousOverflow.current
    }

    return () => {
      document.body.style.overflow = previousOverflow.current
    }
  }, [isNavOpen])

  useEffect(() => {
    const root = document.documentElement

    const setGlowPosition = (x: number, y: number) => {
      if (glowAnimation.current !== null) {
        cancelAnimationFrame(glowAnimation.current)
      }

      glowAnimation.current = requestAnimationFrame(() => {
        root.style.setProperty('--cursor-x', `${x}px`)
        root.style.setProperty('--cursor-y', `${y}px`)
      })
    }

    const handlePointerMove = (event: PointerEvent) => {
      setGlowPosition(event.clientX, event.clientY)
    }

    setGlowPosition(window.innerWidth / 2, window.innerHeight / 2)

    window.addEventListener('pointermove', handlePointerMove)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)

      if (glowAnimation.current !== null) {
        cancelAnimationFrame(glowAnimation.current)
      }
    }
  }, [])

  const handleToggleNav = () => setIsNavOpen((open) => !open)
  const handleCloseNav = () => setIsNavOpen(false)

  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <header className="site-header" role="banner">
        <div className="logo-mark">Mahaveer Singh</div>
        <nav aria-label="Primary" className="primary-nav">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
            <li className="nav-linkedin">
              <a href="https://www.linkedin.com/in/mahaveer-singh-439830169/" target="_blank" rel="noreferrer noopener">
                LinkedIn
              </a>
            </li>
          </ul>
        </nav>
        <div className="header-actions">
          <a className="resume-link" href="#contact">
            Get in touch
          </a>
          <button
            type="button"
            className="mobile-nav-toggle"
            aria-label={isNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isNavOpen}
            onClick={handleToggleNav}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`mobile-nav-backdrop ${isNavOpen ? 'is-visible' : ''}`} onClick={handleCloseNav} />
      <aside className={`mobile-nav ${isNavOpen ? 'is-open' : ''}`} aria-hidden={!isNavOpen}>
        <nav aria-label="Mobile" className="mobile-nav-menu">
          <ul>
            {navItems.map((item) => (
              <li key={`mobile-${item.id}`}>
                <a href={`#${item.id}`} onClick={handleCloseNav}>
                  {item.label}
                </a>
              </li>
            ))}
            <li className="nav-linkedin">
              <a
                href="https://www.linkedin.com/in/mahaveer-singh-439830169/"
                target="_blank"
                rel="noreferrer noopener"
                onClick={handleCloseNav}
              >
                LinkedIn
              </a>
            </li>
          </ul>
          <a className="mobile-contact" href="#contact" onClick={handleCloseNav}>
            Get in touch
          </a>
        </nav>
      </aside>

      <main>
        <section className="hero" aria-label="Introduction">
          <p className="eyebrow">IT Support Engineer</p>
          <h1>Keeping modern workplaces secure, reliable, and responsive.</h1>
          <h2>
            I troubleshoot endpoint, network, and cloud services with a focus on proactive monitoring, resilient operations, and satisfied
            users.
          </h2>
          <p>
            I specialize in Datto RMM, Microsoft 365, Azure AD, and Windows Server environments—helping MSPs and in-house teams protect
            infrastructure, minimize downtime, and deliver dependable employee experiences every day.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">
              Explore highlights
            </a>
            <a className="button ghost" href="#experience">
              View experience
            </a>
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-heading">
          <div className="section-heading">
            <span className="section-index">01</span>
            <h2 id="about-heading">About</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p>
                I’m an IT Support Engineer with hands-on experience across remote management, Microsoft cloud services, and Windows Server
                ecosystems. I combine meticulous troubleshooting with calm communication so users feel supported and systems stay healthy.
              </p>
              <p>
                From documenting RMM playbooks to hardening retail networks, I focus on predictable processes, proactive monitoring, and
                secure configurations that keep teams productive. I’m driven by continuous improvement and the satisfaction that comes from a
                well-run environment.
              </p>
            </div>
            <aside className="about-aside">
              <h3>Focus areas</h3>
              <ul>
                {skillHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="experience" id="experience" aria-labelledby="experience-heading">
          <div className="section-heading">
            <span className="section-index">02</span>
            <h2 id="experience-heading">Experience</h2>
          </div>
          <div className="experience-timeline">
            {experience.map((item) => (
              <article key={`${item.company}-${item.role}`} className="experience-item">
                <header>
                  <div className="experience-meta">
                    <h3>{item.role}</h3>
                    {item.link ? (
                      <a href={item.link} target="_blank" rel="noreferrer noopener">
                        {item.company}
                      </a>
                    ) : (
                      <span>{item.company}</span>
                    )}
                  </div>
                  <span className="experience-period">{item.period}</span>
                </header>
                <p>{item.description}</p>
                <ul className="experience-achievements">
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
                <ul className="chip-list">
                  {item.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="projects" id="projects" aria-labelledby="projects-heading">
          <div className="section-heading">
            <span className="section-index">03</span>
            <h2 id="projects-heading">Selected Highlights</h2>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.name} className="project-card">
                <header>
                  <h3>{project.name}</h3>
                  {project.highlight ? <span className="project-highlight">{project.highlight}</span> : null}
                </header>
                <p>{project.description}</p>
                <ul className="chip-list">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="project-links">
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer noopener">
                      View project
                    </a>
                  ) : null}
                  {project.repoUrl ? (
                    <a href={project.repoUrl} target="_blank" rel="noreferrer noopener">
                      View code
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-heading">
          <div className="section-heading">
            <span className="section-index">04</span>
            <h2 id="contact-heading">Let’s Collaborate</h2>
          </div>
          <div className="contact-content">
            <p>
              I’m open to IT support roles focused on remote monitoring, Microsoft cloud services, and secure endpoint management. Let’s
              connect to discuss how I can strengthen your operations.
            </p>
            <a className="button primary" href="mailto:smahaveermadhu@gmail.com">
              Start a conversation
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <span>Mahaveer Singh © {new Date().getFullYear()}</span>
        </div>
        <ul className="footer-links">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a href={link.url} target={link.url.startsWith('http') ? '_blank' : '_self'} rel="noreferrer noopener">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  )
}

export default App
