import { useState, ChangeEvent, FormEvent } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/skills";
import ToolsAndTech from "./components/ToolsAndTech";
import Contact from "./components/Contact";

interface Technology {
  name: string;
  icon: string;
}

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: Technology[];
  github: string;
  demo: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Lung Cancer Prediction System",
    description:
      "Built an Ensemble-Based Lung Cancer Predictor using deep learning for accurate cancer classification.",
    image: "/assets/lung.jpg",
  technologies: [
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" },
  { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
  { name: "Keras", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/keras/keras-original.svg" },
  { name: "CNN", icon: "https://cdn-icons-png.flaticon.com/512/4144/4144749.png" },
],
    github: "https://github.com/lavithesh/LungCancerPrediction",
    demo: ""
  },
  {
    id: 2,
    title: "SHOPPING CART",
    description:
      "Developed a Shopping Cart app with Express.js and Handlebars for real-time cart management.",
    image: "/assets/shoppingcart.png",
  technologies: [
  { name: "Express.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "Handlebars", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/handlebars/handlebars-original.svg" }
],
    github: "https://github.com/lavithesh/Shopping_Cart",
    demo: "https://shopping-cart-frvu.onrender.com"
  },
  {
    id: 3,
    title: "CAREER NAVIGATOR",
    description:
      "Developed a Career Navigator app using MERN and TypeScript for IT career guidance.",
    image: "/assets/cn.jpg",
 technologies: [
  { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Express.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" }
],
    github:"https://github.com/lavithesh/Career-Navigator",
    demo: "https://career-navigator-iota.vercel.app/"
  },
  {
    id: 4,
    title: "TODO MANAGEMENT SYSTEM",
    description:
      "Created a To-Do List app using React.js and Tailwind CSS for daily task organization.",
    image: "/assets/Todoo.jpg",
    technologies: [
    { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" }
  ],
    github: "https://github.com/lavithesh/ReactTodo",
    demo: "https://react-todo-beige-xi.vercel.app/"
  },
  {
    id: 5,
    title: "WEATHER APP SYSTEM",
    description:
      "Built a Weather App using APIs and JavaScript for live weather updates.",
    image: "/assets/weather.png",
    technologies: [
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "API Integration", icon: "https://cdn-icons-png.flaticon.com/512/149/149446.png" }
  ],
    github: "https://github.com/lavithesh/Weather-app",
    demo: "https://weather-app-lfei.vercel.app/"
  },
  {
    id: 6,
    title: "FLIP GAME APPLICATION",
    description:
      "A Flip Game is an interactive puzzle app that enhances logic and strategy through engaging tile-flipping challenges.",
    image: "/assets/flip.png",
      technologies: [
    { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" },
    { name: "Vite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" }
  ],
    github: "https://github.com/lavithesh/FlipGame",
    demo: "https://flip-game-liart.vercel.app/"
  }
];


export default function App() {
  const [form, setForm] = useState({
    "entry.593212027": "",
    "entry.533863544": "",
    "entry.381445346": "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.target as HTMLFormElement;
    const formData = new FormData(formElement);
    const encodedData = Array.from(formData.entries())
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
      .join('&');
    try {
      await fetch(
        `https://docs.google.com/forms/d/e/1FAIpQLScpItR_Pm-y2PS3C33-hXXNDynTp1Zkmld9lGQ_TIH13Ssd4Q/formResponse?${encodedData}`,
        { method: 'POST', mode: 'no-cors' }
      );
      alert("Your message has been sent! Thank you for reaching out.");
      setForm({
        "entry.593212027": "",
        "entry.533863544": "",
        "entry.381445346": "",
      });
    } catch (error) {
      alert("Sorry, there was a problem sending your message. Please try again later.");
    }
  };

  return (
    <div
      className="min-h-screen text-gray-900"
      style={{
        backgroundImage: `radial-gradient(circle at 51% 29%, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.02) 3%,transparent 3%, transparent 100%),radial-gradient(circle at 95% 73%, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.03) 3%,transparent 3%, transparent 100%),radial-gradient(circle at 66% 49%, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.02) 3%,transparent 3%, transparent 100%),radial-gradient(circle at 89% 3%, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.02) 3%,transparent 3%, transparent 100%),radial-gradient(circle at 84% 66%, rgba(0,0,0,0.01) 0%, rgba(0,0,0,0.01) 3%,transparent 3%, transparent 100%),radial-gradient(circle at 85% 96%, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.02) 7%,transparent 7%, transparent 100%),radial-gradient(circle at 26% 14%, rgba(0,0,0,0.01) 0%, rgba(0,0,0,0.01) 7%,transparent 7%, transparent 100%),radial-gradient(circle at 59% 13%, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.03) 7%,transparent 7%, transparent 100%),radial-gradient(circle at 21% 44%, rgba(0,0,0,0.01) 0%, rgba(0,0,0,0.01) 7%,transparent 7%, transparent 100%),radial-gradient(circle at 9% 11%, rgba(0,0,0,0.01) 0%, rgba(0,0,0,0.01) 7%,transparent 7%, transparent 100%),radial-gradient(circle at 70% 60%, rgba(0,0,0,0.01) 0%, rgba(0,0,0,0.01) 7%,transparent 7%, transparent 100%),radial-gradient(circle at 27% 19%, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.02) 7%,transparent 7%, transparent 100%),radial-gradient(circle at 33% 2%, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.02) 7%,transparent 7%, transparent 100%),radial-gradient(circle at 91% 36%, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.02) 5%,transparent 5%, transparent 100%),radial-gradient(circle at 100% 8%, rgba(0,0,0,0.01) 0%, rgba(0,0,0,0.01) 5%,transparent 5%, transparent 100%),radial-gradient(circle at 87% 65%, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.02) 5%,transparent 5%, transparent 100%),radial-gradient(circle at 36% 37%, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.03) 5%,transparent 5%, transparent 100%),radial-gradient(circle at 89% 79%, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.02) 5%,transparent 5%, transparent 100%),linear-gradient(90deg, hsla(245,0%,100%,1),hsla(230,0%,100%,1))`
      }}
    >
      <Navbar />
      <Hero />
      <main className="max-w-6xl mx-auto px-6">
        <About />
        <Skills />
        <ToolsAndTech />
        <Projects projects={projects} />
        <Contact form={form} handleChange={handleChange} handleSubmit={handleSubmit} />
        <footer id="resume" className="py-12 text-center text-gray-400">
          <div className="max-w-2xl mx-auto">
            <p className="mb-4">
              © {new Date().getFullYear()} Lavithesh B K. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
