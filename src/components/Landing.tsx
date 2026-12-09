import { PropsWithChildren } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { MdArrowForward } from "react-icons/md";
import { TbDownload } from "react-icons/tb";
import { smoother } from "./Navbar";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  const scrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.innerWidth > 1024 && smoother) {
      e.preventDefault();
      smoother.scrollTo("#work", true, "top top");
    }
  };

  return (
    <section className="landing-section" id="landingDiv">
      <div className="landing-container">
        <div className="landing-intro">
          <h2>Hello! I&apos;m</h2>
          <h1>
            BARATH
            <br />
            <span>NAIDU</span>
          </h1>
          <p className="landing-summary">
            Building secure, scalable full-stack web applications with Java,
            Spring Boot, React, TypeScript, and MySQL.
          </p>
          <div className="landing-cta-group">
            <a
              href="#work"
              onClick={scrollToProjects}
              className="landing-cta-primary"
              data-cursor="disable"
            >
              <span>View Projects</span>
              <MdArrowForward aria-hidden="true" />
            </a>
            <a
              href="/Barath_Naidu_Resume.pdf"
              download="Barath_Naidu_Resume.pdf"
              className="landing-cta-secondary"
              data-cursor="disable"
            >
              <TbDownload aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
          <div className="landing-quick-links">
            <a
              href="https://github.com/Barath-Naidu"
              target="_blank"
              rel="noreferrer"
              aria-label="Barath Naidu GitHub"
              data-cursor="disable"
            >
              <FaGithub aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/barath-naidu"
              target="_blank"
              rel="noreferrer"
              aria-label="Barath Naidu LinkedIn"
              data-cursor="disable"
            >
              <FaLinkedinIn aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
        <div className="landing-info">
          <h3>Java</h3>
          <h2 className="landing-info-h2">
            <div className="landing-h2-1">Full Stack</div>
            <div className="landing-h2-2">Backend &amp;</div>
          </h2>
          <h2>
            <div className="landing-h2-info">Developer</div>
            <div className="landing-h2-info-1">UI Engineer</div>
          </h2>
        </div>
      </div>
      {children}
    </section>
  );
};

export default Landing;
