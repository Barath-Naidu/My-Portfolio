import { ReactNode } from "react";
import {
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJs,
  FaLayerGroup,
  FaScrewdriverWrench,
  FaServer,
} from "react-icons/fa6";
import { FaReact } from "react-icons/fa";
import {
  SiEclipseide,
  SiHibernate,
  SiIntellijidea,
  SiJsonwebtokens,
  SiMysql,
  SiPostman,
  SiRender,
  SiSpringboot,
  SiSpringsecurity,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import "./styles/TechStack.css";

type StackItem = {
  name: string;
  icon?: ReactNode;
};

type StackCategory = {
  id: string;
  badge: string;
  title: string;
  description: string;
  icon: ReactNode;
  items: StackItem[];
};

const stackCategories: StackCategory[] = [
  {
    id: "backend",
    badge: "Server-Side & Security",
    title: "Backend Development",
    description:
      "Designing reliable server-side architectures, authentication flows, desktop software, and database-driven RESTful systems.",
    icon: <FaServer aria-hidden="true" />,
    items: [
      { name: "Java (Core, OOP)", icon: <FaJava aria-hidden="true" /> },
      { name: "Spring Boot", icon: <SiSpringboot aria-hidden="true" /> },
      { name: "Spring Security", icon: <SiSpringsecurity aria-hidden="true" /> },
      { name: "Spring Data JPA", icon: <FaJava aria-hidden="true" /> },
      { name: "Hibernate", icon: <SiHibernate aria-hidden="true" /> },
      { name: "JDBC", icon: <FaJava aria-hidden="true" /> },
      { name: "REST APIs" },
      { name: "Java Swing", icon: <FaJava aria-hidden="true" /> },
      {
        name: "JWT Authentication",
        icon: <SiJsonwebtokens aria-hidden="true" />,
      },
      { name: "BCrypt" },
      { name: "TOTP-Based 2FA" },
      { name: "WebAuthn / Passkeys" },
      { name: "Exception Handling" },
    ],
  },
  {
    id: "frontend",
    badge: "UI & Client Engineering",
    title: "Frontend Development",
    description:
      "Building responsive, accessible interfaces and interactive web applications with clean layouts, typography, and motion.",
    icon: <FaLayerGroup aria-hidden="true" />,
    items: [
      { name: "HTML5", icon: <FaHtml5 aria-hidden="true" /> },
      { name: "CSS3", icon: <FaCss3Alt aria-hidden="true" /> },
      { name: "JavaScript (ES6+)", icon: <FaJs aria-hidden="true" /> },
      { name: "TypeScript", icon: <SiTypescript aria-hidden="true" /> },
      { name: "React.js", icon: <FaReact aria-hidden="true" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss aria-hidden="true" /> },
      { name: "Responsive Web Design" },
      { name: "Vite", icon: <SiVite aria-hidden="true" /> },
      { name: "GSAP" },
    ],
  },
  {
    id: "database",
    badge: "Data & Cloud Storage",
    title: "Database & Storage",
    description:
      "Structuring normalized relational schemas, executing transactional queries, and integrating private cloud object storage.",
    icon: <FaDatabase aria-hidden="true" />,
    items: [
      { name: "SQL", icon: <FaDatabase aria-hidden="true" /> },
      { name: "MySQL", icon: <SiMysql aria-hidden="true" /> },
      { name: "TiDB Cloud", icon: <FaDatabase aria-hidden="true" /> },
      {
        name: "Supabase S3-Compatible Storage",
        icon: <SiSupabase aria-hidden="true" />,
      },
      { name: "DBMS" },
    ],
  },
  {
    id: "tools",
    badge: "Workflow & Collaboration",
    title: "Tools & Technologies",
    description:
      "Managing version control, IDE development, API testing, cloud deployments, and collaborative engineering workflows.",
    icon: <FaScrewdriverWrench aria-hidden="true" />,
    items: [
      { name: "Git", icon: <FaGitAlt aria-hidden="true" /> },
      { name: "GitHub", icon: <FaGithub aria-hidden="true" /> },
      { name: "IntelliJ IDEA", icon: <SiIntellijidea aria-hidden="true" /> },
      { name: "Eclipse", icon: <SiEclipseide aria-hidden="true" /> },
      { name: "VS Code", icon: <VscVscode aria-hidden="true" /> },
      { name: "Maven" },
      { name: "Postman", icon: <SiPostman aria-hidden="true" /> },
      { name: "Vercel", icon: <SiVercel aria-hidden="true" /> },
      { name: "Render", icon: <SiRender aria-hidden="true" /> },
      { name: "Problem-solving" },
      { name: "Quick learner" },
      { name: "Communication" },
      { name: "Teamwork" },
    ],
  },
];

const TechStack = () => {
  return (
    <section className="techstack-section" id="skills">
      <div className="techstack-container section-container">
        <div className="techstack-header">
          <span className="techstack-eyebrow">What I Do &amp; Technical Skills</span>
          <h2>
            My <span>Skills &amp; Stack</span>
          </h2>
          <p className="techstack-subtitle">
            Core languages, frameworks, databases, and developer tooling I use
            to build full-stack web and Java applications.
          </p>
        </div>

        <div className="techstack-grid">
          {stackCategories.map((category, index) => (
            <article className="techstack-card" key={category.id}>
              <div className="techstack-card-meta">
                <span className="techstack-card-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="techstack-card-badge">{category.badge}</span>
              </div>

              <div className="techstack-card-head">
                <div className="techstack-card-icon">{category.icon}</div>
                <h3>{category.title}</h3>
              </div>

              <p className="techstack-card-desc">{category.description}</p>

              <div className="techstack-pills">
                {category.items.map((item) => (
                  <span className="techstack-pill" key={item.name}>
                    {item.icon && (
                      <span className="techstack-pill-icon">{item.icon}</span>
                    )}
                    <span>{item.name}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
