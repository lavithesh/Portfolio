import { useEffect, useRef, useState } from 'react';
import { Brain, CloudSun, Compass, Grid2X2, ListChecks, Search, ShoppingBag, Ticket, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const categories = ['All projects', 'Applications', 'Machine learning', 'Games'] as const;
type Category = Exclude<(typeof categories)[number], 'All projects'>;

interface Project {
  title: string;
  category: Category;
  description: string;
  details: string[];
  theme: string;
  icon: typeof Search;
  image?: string;
  preview?: string[];
  stack?: string[];
  github?: string;
  demo?: string;
  profile?: string;
  date?: string;
  courseProject?: boolean;
}

const projects: Project[] = [
  {
    title: 'BookMyTicket',
    category: 'Applications',
    description: 'Built during the Java Full Stack Development course at JSpiders. The app brings ticket search, online booking, payments, and reservation management into one workflow.',
    details: ['Search available tickets before booking.', 'Complete online bookings and payments in one workflow.', 'Return to manage existing reservations.'],
    theme: 'plum',
    icon: Ticket,
    preview: ['Search', 'Reserve', 'Manage'],
    date: 'Dec 2025 – Feb 2026',
    courseProject: true,
    profile: 'https://in.linkedin.com/in/lavitheshbk',
  },
  {
    title: 'Lost and Found',
    category: 'Applications',
    description: 'An item-recovery project focused on helping people reconnect with misplaced belongings.',
    details: [],
    theme: 'mint',
    icon: Search,
    profile: 'https://in.linkedin.com/in/lavitheshbk',
  },
  {
    title: 'Career Navigator',
    category: 'Applications',
    description: 'An IT career guidance app that helps users explore career paths from a React frontend backed by Node.js and MongoDB.',
    details: ['Explore different paths in IT through a dedicated web interface.', 'Pair a typed React frontend with an Express backend and MongoDB.'],
    theme: 'blue',
    icon: Compass,
    image: 'cn.jpg',
    stack: ['React', 'TypeScript', 'Express.js', 'MongoDB'],
    github: 'Career-Navigator',
    demo: 'https://career-navigator-iota.vercel.app/',
  },
  {
    title: 'Shopping Cart',
    category: 'Applications',
    description: 'An e-commerce demo that connects a browsable product catalog to cart actions and persistent order storage.',
    details: ['Render product listings with Handlebars templates.', 'Handle shopping cart operations through Express.', 'Store order data in MongoDB.'],
    theme: 'amber',
    icon: ShoppingBag,
    image: 'shoppingcart.png',
    stack: ['Express.js', 'Handlebars', 'MongoDB'],
    github: 'Shopping_Cart',
    demo: 'https://shopping-cart-frvu.onrender.com',
  },
  {
    title: 'Lung Cancer Prediction System',
    category: 'Machine learning',
    description: 'An academic project exploring lung cancer classification by combining deep learning models in an ensemble.',
    details: ['Explore classification using an ensemble of deep learning models.', 'Use TensorFlow and Keras for modeling, with Flask on the application side.'],
    theme: 'rose',
    icon: Brain,
    image: 'lung.jpg',
    stack: ['Python', 'TensorFlow', 'Keras', 'Flask'],
    github: 'LungCancerPrediction',
  },
  {
    title: 'React Todo',
    category: 'Applications',
    description: 'A task manager that lets users add, edit, and delete tasks while retaining the list between visits on the same browser.',
    details: ['Create, update, and remove tasks through React state.', 'Persist the task list in browser local storage.'],
    theme: 'teal',
    icon: ListChecks,
    image: 'ReactTodoList.png',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    github: 'ReactTodo',
    demo: 'https://react-todo-beige-xi.vercel.app/',
  },
  {
    title: 'Weather App',
    category: 'Applications',
    description: 'A browser app that brings live weather data from an external API into a JavaScript interface.',
    details: ['Fetch current weather data from an external API.', 'Display API responses in a browser interface built with JavaScript, HTML, and CSS.'],
    theme: 'sky',
    icon: CloudSun,
    image: 'weather.png',
    stack: ['JavaScript', 'HTML & CSS', 'API integration'],
    github: 'Weather-app',
    demo: 'https://weather-app-lfei.vercel.app/',
  },
  {
    title: 'Flip Game',
    category: 'Games',
    description: 'An interactive memory game where players flip tiles and use what they remember to find matches.',
    details: ['Reveal tiles through a responsive, interactive board.', 'Use matching game logic to track players’ choices.'],
    theme: 'violet',
    icon: Grid2X2,
    image: 'flip.png',
    stack: ['React', 'TypeScript', 'Vite'],
    github: 'FlipGame',
    demo: 'https://flip-game-liart.vercel.app/',
  },
];

function ProjectCover({ project, eager = false }: { project: Project; eager?: boolean }) {
  const Icon = project.icon;
  return (
    <div className={`project-cover project-cover--${project.theme} ${project.image ? 'cover-screenshot' : 'cover-illustration'}`} aria-hidden="true">
      <div className="cover-grid" />
      {project.image ? (
        <div className="cover-frame">
          <div className="cover-toolbar"><i /><i /><i /></div>
          <img src={`/assets/${project.image}`} alt="" width="640" height="360" loading={eager ? 'eager' : 'lazy'} />
        </div>
      ) : (
        <div className="cover-emblem">
          <Icon size={50} strokeWidth={1.5} />
          {project.preview && <div className="cover-flow">{project.preview.map(item => <span key={item}>{item}</span>)}</div>}
        </div>
      )}
      {project.image && <div className="cover-icon"><Icon size={23} strokeWidth={1.75} /></div>}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.github && <a href={`https://github.com/lavithesh/${project.github}`} target="_blank" rel="noreferrer" aria-label={`${project.title} source code on GitHub`}><FaGithub aria-hidden="true" /> Source code</a>}
      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`}>Live demo</a>}
      {project.profile && <a href={project.profile} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn profile</a>}
    </>
  );
}

interface ProjectsProps {
  selectedTitle: string | null;
  onSelect: (title: string | null) => void;
}

export default function Projects({ selectedTitle, onSelect }: ProjectsProps) {
  const [category, setCategory] = useState<(typeof categories)[number]>('All projects');
  const [search, setSearch] = useState('');
  const selected = projects.find(project => project.title === selectedTitle);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const query = search.trim().toLowerCase();
  const filtered = projects.filter(project =>
    (category === 'All projects' || project.category === category)
    && [project.title, project.category, project.description, ...project.details, ...(project.stack ?? [])].join(' ').toLowerCase().includes(query)
  );

  useEffect(() => {
    if (!selected || !dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    closeButton.current?.focus();
  }, [selected]);

  return (
    <>
      <div className="project-controls">
        <div className="project-filters" role="group" aria-label="Project category">
          {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <label className="project-search">
          <Search size={18} aria-hidden="true" /><span className="sr-only">Search projects or technologies</span>
          <input type="search" placeholder="Search projects" value={search} onChange={event => setSearch(event.target.value)} />
        </label>
      </div>
      <p className="project-count" role="status">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p>
      {filtered.length === 0 ? (
        <div className="project-empty"><p>No projects match your search.</p><button type="button" className="button button-outline" onClick={() => { setSearch(''); setCategory('All projects'); }}>Clear filters</button></div>
      ) : (
        <div className={category === 'All projects' && !query ? 'project-grid project-grid--highlights' : 'project-grid'}>
          {filtered.map(project => (
            <article className="project-card" key={project.title}>
              <ProjectCover project={project} />
              <div className="project-content">
                <p className="project-category">{project.courseProject ? <a href="#training">JSpiders course project</a> : project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.stack && <ul className="tags" aria-label="Technologies">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>}
                <div className="project-links">
                  {project.details.length > 0 && <button className="project-details" type="button" aria-haspopup="dialog" onClick={() => onSelect(project.title)} aria-label={`View details for ${project.title}`}>View details</button>}
                  <ProjectLinks project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title" onClose={() => onSelect(null)}>
        <div className="project-dialog-header">
          <h3 id="project-dialog-title">{selected?.title}</h3>
          <button className="project-dialog-close" ref={closeButton} type="button" onClick={() => dialog.current?.close()} aria-label="Close project details"><X size={21} aria-hidden="true" /></button>
        </div>
        {selected && (
          <>
            <ProjectCover project={selected} eager />
            <div className="project-dialog-content">
              {selected.date && <p className="project-category">{selected.date}</p>}
              <p>{selected.description}</p>
              <h4>What it does</h4>
              <ul className="project-highlights">{selected.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
              {selected.stack && <ul className="tags" aria-label="Technologies">{selected.stack.map(item => <li key={item}>{item}</li>)}</ul>}
              <div className="project-links"><ProjectLinks project={selected} /></div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
