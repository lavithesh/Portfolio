import { useEffect, useRef, useState } from 'react';
import { BookOpen, Briefcase, Code2, FolderOpen, Home, Mail, Menu, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const sections = [
  { id: 'top', label: 'Overview', icon: Home },
  { id: 'training', label: 'Training', icon: BookOpen },
  { id: 'projects', label: 'Projects', icon: FolderOpen },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'contact', label: 'Contact', icon: Mail },
];

interface NavbarProps {
  github: string;
  linkedin: string;
}

export default function Navbar({ github, linkedin }: NavbarProps) {
  const [active, setActive] = useState('top');
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)).reverse();
    let frame: number | undefined;

    function updateActiveSection() {
      frame = undefined;
      const navigationLine = Math.min(window.innerHeight * 0.3, 160);
      const current = targets.find(target => target && target.getBoundingClientRect().top <= navigationLine);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? 'contact' : current?.id ?? 'top');
    }

    function scheduleUpdate() {
      if (frame === undefined) frame = window.requestAnimationFrame(updateActiveSection);
    }

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, []);

  function navigate() {
    setExpanded(false);
  }

  return (
    <header className="site-navigation" onKeyDown={event => {
      if (event.key === 'Escape' && expanded) {
        setExpanded(false);
        toggle.current?.focus();
      }
    }}>
      <a className="brand" href="#top" onClick={navigate}>
        <span className="brand-mark" aria-hidden="true">LB</span>
        Lavithesh B K
      </a>
      <button
        className="menu-toggle"
        type="button"
        ref={toggle}
        aria-expanded={expanded}
        aria-controls="portfolio-navigation"
        onClick={() => setExpanded(value => !value)}
      >
        {expanded ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        {expanded ? 'Close' : 'Menu'}
      </button>
      <div className="navigation-panel" id="portfolio-navigation" data-expanded={expanded}>
        <nav className="section-nav" aria-label="Portfolio sections">
          {sections.map(({ id, label, icon: Icon }) => (
            <a href={`#${id}`} key={id} aria-current={active === id ? 'location' : undefined} onClick={navigate}>
              <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              {label}
            </a>
          ))}
        </nav>
        <div className="navigation-social">
          <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub aria-hidden="true" /></a>
          <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin aria-hidden="true" /></a>
        </div>
      </div>
    </header>
  );
}
