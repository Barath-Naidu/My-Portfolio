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
  FaScrewdriverWrench,
  FaServer,
  FaUsers,
} from "react-icons/fa6";
import {
  SiApachenetbeanside,
  SiEclipseide,
  SiIntellijidea,
  SiMysql,
  SiSpringboot,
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
    title: "Languages",
    icon: <FaCode />,
    items: [
      { name: "Java", icon: <FaJava /> },
      { name: "JavaScript", icon: <FaJs /> },
    ],
  },
  {
    title: "Frontend",
    icon: <FaLayerGroup />,
    items: [
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
    ],
  },
  {
    title: "Backend & Frameworks",
    icon: <FaServer />,
    items: [
      { name: "Core Java", icon: <FaJava /> },
      { name: "Spring Boot", icon: <SiSpringboot /> },
      { name: "JDBC", icon: <FaJava /> },
      { name: "Java Swing", icon: <FaJava /> },
    ],
  },
  {
    title: "Database & Concepts",
    icon: <FaDatabase />,
    items: [
      { name: "MySQL", icon: <SiMysql /> },
      { name: "OOP" },
      { name: "DBMS" },
      { name: "Exception Handling" },
    ],
  },
  {
    title: "Tools & IDEs",
    icon: <FaScrewdriverWrench />,
    items: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "IntelliJ IDEA", icon: <SiIntellijidea /> },
      { name: "Eclipse", icon: <SiEclipseide /> },
      { name: "NetBeans", icon: <SiApachenetbeanside /> },
      { name: "VS Code", icon: <VscVscode /> },
    ],
  },
  {
    title: "Soft Skills",
    icon: <FaUsers />,
    items: [
      { name: "Problem-solving" },
      { name: "Quick learner" },
      { name: "Communication" },
      { name: "Teamwork" },
    ],
  },
];

const TechStack = () => {
  return (
    <section className="techstack-section">
      <div className="techstack-container section-container">
        <div className="techstack-header">
          <span className="techstack-eyebrow">Skills &amp; Toolkit</span>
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
