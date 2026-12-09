import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaGithub } from "react-icons/fa6";
import { MdArrowOutward, MdDesktopWindows } from "react-icons/md";
import "./styles/Work.css";
import WorkImage from "./WorkImage";

type ProjectCategory =
  | "Full-Stack"
  | "Frontend"
  | "Java / Desktop"
  | "Games";

interface ProjectItem {
  id: string;
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  techStack: string[];
  image: string;
  liveDemo: string | null;
  githubRepo: string;
}

const projects: ProjectItem[] = [
  {
    id: "locksyra",
    name: "Locksyra – Secure Document Management System",
    category: "Full-Stack",
    categoryLabel: "Full-Stack Application",
    description:
      "Full-stack secure document vault enabling private file upload, preview, download, and expiring link sharing. Implements JWT, BCrypt, TOTP 2FA, WebAuthn/passkeys, and Supabase S3-compatible storage across Render and Vercel.",
    techStack: [
      "Java 25",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "React",
      "TypeScript",
      "MySQL",
      "TiDB Cloud",
      "JWT",
      "Supabase Storage",
    ],
    image: "/images/locksyra.png",
    liveDemo: "https://locksyra.vercel.app",
    githubRepo: "https://github.com/Barath-Naidu/Locksyra-App",
  },
  {
    id: "pulsewave",
    name: "PulseWave – Music Streaming Web Application",
    category: "Frontend",
    categoryLabel: "Frontend Web App",
    description:
      "Spotify-inspired responsive music player featuring dynamic track search, HTML5 Audio API playback controls, custom playlist creation, liked songs, and persistent user state stored in LocalStorage.",
    techStack: [
      "HTML5",
      "CSS3",
      "Vanilla JavaScript (ES6+)",
      "HTML5 Audio API",
      "LocalStorage",
    ],
    image: "/images/pulsewave.png",
    liveDemo: "https://barath-naidu.github.io/Spotify-Clone/#home",
    githubRepo: "https://github.com/Barath-Naidu/Spotify-Clone",
  },
  {
    id: "banking-system",
    name: "Banking Management System",
    category: "Java / Desktop",
    categoryLabel: "Java Desktop Application",
    description:
      "Desktop banking application built with Java Swing for user registration, login authentication, account management, deposits, withdrawals, fast cash, PIN changes, balance enquiry, and mini statements backed by MySQL via JDBC.",
    techStack: ["Java", "Java Swing", "JDBC", "MySQL"],
    image: "/images/banking.jpg",
    liveDemo: null,
    githubRepo: "https://github.com/Barath-Naidu/Banking-Management-System",
  },
  {
    id: "portfolio",
    name: "Personal Portfolio Website",
    category: "Frontend",
    categoryLabel: "Frontend Web App",
    description:
      "Responsive personal developer portfolio engineered with React, TypeScript, Vite, and GSAP animations featuring interactive project showcases, categorized resume skills, and direct PDF resume download deployed on Vercel.",
    techStack: ["React", "TypeScript", "Vite", "GSAP"],
    image: "/images/portfolio.jpg",
    liveDemo: "https://barath-naidu-portfolio.vercel.app",
    githubRepo: "https://github.com/Barath-Naidu/My-Portfolio",
  },
  {
    id: "snake-game",
    name: "Snake Game",
    category: "Games",
    categoryLabel: "Interactive Web Game",
    description:
      "Interactive browser Snake game with keyboard controls, snake movement logic, food generation, collision detection, live score & high-score tracking, and game-over restart flow.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    image: "/images/snake.jpg",
    liveDemo:
      "https://barath-naidu.github.io/HTML-CSS-JavaScripts-Projects/SnakeGame/",
    githubRepo:
      "https://github.com/Barath-Naidu/HTML-CSS-JavaScripts-Projects/tree/main/SnakeGame",
  },
  {
    id: "tic-tac-toe",
    name: "Tic-Tac-Toe Game",
    category: "Games",
    categoryLabel: "Interactive Web Game",
    description:
      "Interactive two-player Tic-Tac-Toe game with turn-based gameplay, win and draw state detection, instant game reset and replay controls, and a clean responsive layout.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    image: "/images/tictactoe.jpg",
    liveDemo:
      "https://barath-naidu.github.io/HTML-CSS-JavaScripts-Projects/tic%20tac%20toe/",
    githubRepo:
      "https://github.com/Barath-Naidu/HTML-CSS-JavaScripts-Projects/tree/main/tic%20tac%20toe",
  },
  {
    id: "html-css-collection",
    name: "HTML & CSS Mini Projects (10+ Projects)",
    category: "Frontend",
    categoryLabel: "Frontend Collection",
    description:
      "A collection of 10+ responsive web pages built with HTML5 and CSS3, including landing pages, product showcases, food and hotel menus, registration forms, and profile pages.",
    techStack: ["HTML5", "CSS3", "Responsive Layouts"],
    image: "/images/htmlcss.png",
    liveDemo:
      "https://barath-naidu.github.io/HTML-CSS-Projects/IndiasMilestones/",
    githubRepo: "https://github.com/Barath-Naidu/HTML-CSS-Projects",
  },
];

const miniProjects = [
  {
    name: "Mr. Sundar Pichai",
    liveDemo:
      "https://barath-naidu.github.io/HTML-CSS-Projects/Mr.Sundar_Pichai/",
    githubRepo:
      "https://github.com/Barath-Naidu/HTML-CSS-Projects/tree/main/Mr.Sundar_Pichai",
  },
  {
    name: "Deodorant Website",
    liveDemo: "https://barath-naidu.github.io/HTML-CSS-Projects/Deodarant/",
    githubRepo:
      "https://github.com/Barath-Naidu/HTML-CSS-Projects/tree/main/Deodarant",
  },
  {
    name: "Events",
    liveDemo: "https://barath-naidu.github.io/HTML-CSS-Projects/Events/",
    githubRepo:
      "https://github.com/Barath-Naidu/HTML-CSS-Projects/tree/main/Events",
  },
  {
    name: "Food Menu",
    liveDemo: "https://barath-naidu.github.io/HTML-CSS-Projects/FoodMenu/",
    githubRepo:
      "https://github.com/Barath-Naidu/HTML-CSS-Projects/tree/main/FoodMenu",
  },
  {
    name: "Indian Milestones",
    liveDemo:
      "https://barath-naidu.github.io/HTML-CSS-Projects/IndiasMilestones/",
    githubRepo:
      "https://github.com/Barath-Naidu/HTML-CSS-Projects/tree/main/IndiasMilestones",
  },
  {
    name: "Hotel Reestar",
    liveDemo: "https://barath-naidu.github.io/HTML-CSS-Projects/HotelMenu/",
    githubRepo:
      "https://github.com/Barath-Naidu/HTML-CSS-Projects/tree/main/HotelMenu",
  },
  {
    name: "Perfumy",
    liveDemo: "https://barath-naidu.github.io/HTML-CSS-Projects/Perfumy/",
    githubRepo:
      "https://github.com/Barath-Naidu/HTML-CSS-Projects/tree/main/Perfumy",
  },
  {
    name: "Wardrobe",
    liveDemo: "https://barath-naidu.github.io/HTML-CSS-Projects/Wardrobe/",
    githubRepo:
      "https://github.com/Barath-Naidu/HTML-CSS-Projects/tree/main/Wardrobe",
  },
  {
    name: "Student Registration Form",
    liveDemo:
      "https://barath-naidu.github.io/HTML-CSS-Projects/Student-Register-Form/",
    githubRepo:
      "https://github.com/Barath-Naidu/HTML-CSS-Projects/tree/main/Student-Register-Form",
  },
  {
    name: "Student Profile",
    liveDemo:
      "https://barath-naidu.github.io/HTML-CSS-Projects/Student-Profile/",
    githubRepo:
      "https://github.com/Barath-Naidu/HTML-CSS-Projects/tree/main/Student-Profile",
  },
];

const categories: Array<"All" | ProjectCategory> = [
  "All",
  "Full-Stack",
  "Frontend",
  "Java / Desktop",
  "Games",
];

const Work = () => {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [showMiniProjects, setShowMiniProjects] = useState(true);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [activeCategory, showMiniProjects]);

  return (
    <section className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-header-row">
          <div>
            <span className="work-eyebrow">Featured Work</span>
            <h2>
              Featured <span>Projects</span>
            </h2>
          </div>

          <div
            className="work-filters"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`work-filter-btn ${
                  activeCategory === cat ? "is-active" : ""
                }`}
                onClick={() => setActiveCategory(cat)}
                data-cursor="disable"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="work-grid">
          {filteredProjects.map((project, index) => (
            <article className="work-card" key={project.id}>
              <WorkImage
                image={project.image}
                alt={project.name}
                link={project.liveDemo}
              />

              <div className="work-card-body">
                <div className="work-card-meta">
                  <span className="work-card-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="work-card-category">
                    {project.categoryLabel}
                  </span>
                </div>

                <h3 className="work-card-title">{project.name}</h3>
                <p className="work-card-desc">{project.description}</p>

                <div className="work-tech-list">
                  {project.techStack.map((tech) => (
                    <span className="work-tech-pill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="work-card-actions">
                  {project.liveDemo ? (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="work-btn-primary"
                      data-cursor="disable"
                    >
                      <span>Live Demo</span>
                      <MdArrowOutward aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      className="work-btn-unavailable"
                      title="Desktop Java Swing application — run locally via GitHub repository"
                    >
                      <MdDesktopWindows aria-hidden="true" />
                      <span>Desktop App · No Live Demo</span>
                    </span>
                  )}

                  <a
                    href={project.githubRepo}
                    target="_blank"
                    rel="noreferrer"
                    className="work-btn-secondary"
                    data-cursor="disable"
                  >
                    <FaGithub aria-hidden="true" />
                    <span>GitHub Repo</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mini-projects-box">
          <div className="mini-projects-header">
            <div>
              <h3>HTML5 &amp; CSS3 Mini Projects ({miniProjects.length})</h3>
              <p>
                Individual responsive UI &amp; layout builds hosted on GitHub
                Pages.
              </p>
            </div>
            <button
              type="button"
              className="mini-toggle-btn"
              onClick={() => setShowMiniProjects((prev) => !prev)}
              aria-expanded={showMiniProjects}
              data-cursor="disable"
            >
              {showMiniProjects ? "Hide List" : "Show All 10"}
            </button>
          </div>

          {showMiniProjects && (
            <div className="mini-projects-grid">
              {miniProjects.map((item, idx) => (
                <div className="mini-project-item" key={item.name}>
                  <div className="mini-project-title">
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <h4>{item.name}</h4>
                  </div>
                  <div className="mini-project-links">
                    <a
                      href={item.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Live demo for ${item.name}`}
                      data-cursor="disable"
                    >
                      Live Demo <MdArrowOutward aria-hidden="true" />
                    </a>
                    <a
                      href={item.githubRepo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`GitHub source for ${item.name}`}
                      data-cursor="disable"
                    >
                      <FaGithub aria-hidden="true" /> Code
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Work;
