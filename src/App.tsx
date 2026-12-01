import { useState } from 'react';
import { Award, Briefcase, Code2, Database, GraduationCap, Layers3, Mail, Ticket } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import PortfolioChat from './components/PortfolioChat';
import Projects from './components/Projects';

const linkedin = 'https://in.linkedin.com/in/lavitheshbk';
const github = 'https://github.com/lavithesh';
const email = 'lavithesh7@gmail.com';

const skills = [
  { title: 'Backend', icon: Database, items: ['Java', 'Spring Boot', 'REST APIs', 'SQL', 'Express.js', 'MongoDB'] },
  { title: 'Frontend', icon: Layers3, items: ['React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS'] },
  { title: 'Tools & data', icon: Code2, items: ['Git & GitHub', 'Android Studio', 'Python', 'Pandas', 'Power BI'] },
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="portfolio-layout">
        <Navbar github={github} linkedin={linkedin} />
        <div className="portfolio-content">
          <main id="main" tabIndex={-1}>
            <section id="top" tabIndex={-1} className="hero-zone" aria-labelledby="hero-title">
              <div className="shell hero">
                <div className="hero-copy">
                  <p className="eyebrow"><span aria-hidden="true" /> Java Full Stack Developer</p>
                  <h1 id="hero-title">Lavithesh <em>B K</em></h1>
                  <p className="hero-description">I build web applications and REST APIs with Java and Spring Boot. My experience spans backend development, Android frontend work, and debugging features as part of a software team.</p>
                  <div className="hero-actions">
                    <a className="button button-primary" href="#projects">Explore projects</a>
                    <a className="button button-outline" href={linkedin} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a>
                  </div>
                </div>
                <div className="portrait">
                  <img src="/assets/one.png" alt="Lavithesh B K" fetchPriority="high" />
                  <div className="portrait-label"><Code2 size={20} aria-hidden="true" /><span>Java / Spring Boot</span></div>
                </div>
              </div>
            </section>

            <section id="training" className="shell section training-section" aria-labelledby="training-title" tabIndex={-1}>
              <div className="training-feature">
                <div className="training-story">
                  <p className="eyebrow">JSpiders Training &amp; Development Center</p>
                  <h2 id="training-title">Java Full Stack Development</h2>
                  <p className="training-period">Rajajinagar, Karnataka · Jun 2025 – Jun 2026</p>
                  <p>I built <strong>BookMyTicket</strong> during the course, applying my full-stack training to a ticket reservation app. It lets users find available tickets, make payments, and manage their reservations.</p>
                  <button className="training-link" type="button" aria-haspopup="dialog" onClick={() => setSelectedProject('BookMyTicket')}><Ticket size={19} aria-hidden="true" /> View BookMyTicket</button>
                </div>
                <aside className="course-credential" aria-labelledby="certificate-title">
                  <div className="credential-mark"><Award size={32} strokeWidth={1.5} aria-hidden="true" /></div>
                  <p className="eyebrow">Issued by JSpiders</p>
                  <h3 id="certificate-title">Java Full Stack Development Certificate</h3>
                </aside>
              </div>
            </section>

            <section id="projects" tabIndex={-1} className="work-section">
              <div className="shell section">
                <div className="section-heading">
                  <h2>Selected projects</h2>
                  <a className="text-link" href={github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GitHub profile</a>
                </div>
                <Projects selectedTitle={selectedProject} onSelect={setSelectedProject} />
              </div>
            </section>

            <section id="experience" tabIndex={-1} className="shell section">
              <div className="section-heading"><h2>Experience &amp; education</h2></div>
              <div className="background-grid">
                <div className="experience-list">
                  <article className="experience">
                    <span className="section-icon"><Briefcase size={20} aria-hidden="true" /></span>
                    <div>
                      <p className="eyebrow">Software Engineer Intern</p>
                      <h3>Kanilebettu Technologies</h3>
                      <p>Contributed to Mercotrace by developing Android frontend modules, working on the Spring Boot backend, debugging application issues, and implementing a new feature with the team.</p>
                      <ul className="tags" aria-label="Technologies"><li>Java</li><li>Spring Boot</li><li>Android Studio</li><li>REST APIs</li></ul>
                    </div>
                  </article>
                  <article className="experience">
                    <span className="section-icon"><Briefcase size={20} aria-hidden="true" /></span>
                    <div>
                      <p className="eyebrow">Data Analyst Intern</p>
                      <h3>Codelab Systems</h3>
                      <p className="muted">Sep – Dec 2024</p>
                      <p>Worked on data analysis projects using Python, Pandas, Power BI, and Excel.</p>
                    </div>
                  </article>
                </div>
                <article className="education-card">
                  <span className="section-icon"><GraduationCap size={22} aria-hidden="true" /></span>
                  <p className="eyebrow">Undergraduate degree</p>
                  <h3>B.E. in Information Science &amp; Engineering</h3>
                  <p>Srinivas Institute of Technology, Mangalore</p>
                  <p className="muted">2021 – 2025</p>
                </article>
              </div>
            </section>

            <section id="skills" tabIndex={-1} className="shell section skills-section">
              <div className="section-heading"><h2>Technical skills</h2></div>
              <div className="skills-grid">
                {skills.map(({ title, icon: Icon, items }) => (
                  <article className="skill-card" key={title}>
                    <Icon size={23} aria-hidden="true" /><h3>{title}</h3>
                    <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
                  </article>
                ))}
              </div>
            </section>

            <section id="contact" tabIndex={-1} className="shell section contact-section">
              <div className="contact-panel">
                <div>
                  <h2>Get in touch</h2>
                  <p>Have a role or project in mind? Send me a message or connect with me on LinkedIn.</p>
                  <div className="contact-links">
                    <a href={`mailto:${email}`}><Mail size={19} aria-hidden="true" /> {email}</a>
                    <a href={linkedin} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a>
                  </div>
                </div>
                <Contact email={email} />
              </div>
            </section>
          </main>
          <footer className="shell footer"><span>© {new Date().getFullYear()} Lavithesh B K</span><a href="#top">Back to top</a></footer>
        </div>
      </div>
      <PortfolioChat />
    </>
  );
}
