import { ReactNode } from "react";
import {
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJs,
  FaLayerGroup,
  FaReact,
  FaScrewdriverWrench,
  FaServer,
  FaShieldHalved,
} from "react-icons/fa6";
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
  title: string;
  icon: ReactNode;
  items: StackItem[];
};

const stackCategories: StackCategory[] = [
  {
    title: "Programming Languages",
    icon: <FaCode aria-hidden="true" />,
    items: [
      { name: "Java (Core, OOP)", icon: <FaJava aria-hidden="true" /> },
      { name: "JavaScript (ES6+)", icon: <FaJs aria-hidden="true" /> },
      { name: "TypeScript", icon: <SiTypescript aria-hidden="true" /> },
      { name: "SQL", icon: <FaDatabase aria-hidden="true" /> },
    ],
  },
  {
    title: "Frontend Development",
    icon: <FaLayerGroup aria-hidden="true" />,
    items: [
      { name: "HTML5", icon: <FaHtml5 aria-hidden="true" /> },
      { name: "CSS3", icon: <FaCss3Alt aria-hidden="true" /> },
      { name: "React.js", icon: <FaReact aria-hidden="true" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss aria-hidden="true" /> },
      { name: "Responsive Web Design" },
      { name: "Vite", icon: <SiVite aria-hidden="true" /> },
      { name: "GSAP" },
    ],
  },
  {
    title: "Backend Development",
    icon: <FaServer aria-hidden="true" />,
    items: [
      { name: "Spring Boot", icon: <SiSpringboot aria-hidden="true" /> },
      { name: "Spring Security", icon: <SiSpringsecurity aria-hidden="true" /> },
      { name: "Spring Data JPA", icon: <FaJava aria-hidden="true" /> },
      { name: "Hibernate", icon: <SiHibernate aria-hidden="true" /> },
      { name: "JDBC", icon: <FaJava aria-hidden="true" /> },
      { name: "REST APIs" },
      { name: "Java Swing", icon: <FaJava aria-hidden="true" /> },
    ],
  },
  {
    title: "Databases",
    icon: <FaDatabase aria-hidden="true" />,
    items: [
      { name: "MySQL", icon: <SiMysql aria-hidden="true" /> },
      { name: "TiDB Cloud", icon: <FaDatabase aria-hidden="true" /> },
      {
        name: "Supabase S3-Compatible Storage",
        icon: <SiSupabase aria-hidden="true" />,
      },
    ],
  },
  {
    title: "Tools and Platforms",
    icon: <FaScrewdriverWrench aria-hidden="true" />,
    items: [
      { name: "Git", icon: <FaGitAlt aria-hidden="true" /> },
      { name: "GitHub", icon: <FaGithub aria-hidden="true" /> },
      { name: "VS Code", icon: <VscVscode aria-hidden="true" /> },
      { name: "IntelliJ IDEA", icon: <SiIntellijidea aria-hidden="true" /> },
      { name: "Eclipse", icon: <SiEclipseide aria-hidden="true" /> },
      { name: "Maven" },
      { name: "Postman", icon: <SiPostman aria-hidden="true" /> },
      { name: "Vercel", icon: <SiVercel aria-hidden="true" /> },
      { name: "Render", icon: <SiRender aria-hidden="true" /> },
    ],
  },
  {
    title: "Other Technologies",
    icon: <FaShieldHalved aria-hidden="true" />,
    items: [
      {
        name: "JWT Authentication",
        icon: <SiJsonwebtokens aria-hidden="true" />,
      },
      { name: "BCrypt" },
      { name: "TOTP-Based 2FA" },
      { name: "WebAuthn / Passkeys" },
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
          <span className="techstack-eyebrow">Technical Skills</span>
          <h2>
            My <span>Tech Stack</span>
          </h2>
        </div>

        <div className="techstack-grid">
          {stackCategories.map((category) => (
            <div className="techstack-card" key={category.title}>
              <div className="techstack-card-head">
                <div className="techstack-card-icon">{category.icon}</div>
                <h3>{category.title}</h3>
              </div>

              <div className="techstack-pills">
                {category.items.map((item) => (
                  <span className="techstack-pill" key={item.name}>
                    {item.icon && (
                      <span className="techstack-pill-icon">{item.icon}</span>
                    )}
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
