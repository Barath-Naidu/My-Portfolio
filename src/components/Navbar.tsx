import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { TbDownload } from "react-icons/tb";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const handleDocumentClick = (e: MouseEvent) => {
      if (window.innerWidth <= 1024) return;
      const target = (e.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const dataHref = target.getAttribute("data-href");
      const href = target.getAttribute("href");
      if (href === "/#" || href === "#") {
        e.preventDefault();
        smoother.scrollTo(0, true);
        return;
      }
      const hashTarget = dataHref || (href?.startsWith("#") ? href : null);
      if (hashTarget && hashTarget.length > 1) {
        e.preventDefault();
        smoother.scrollTo(hashTarget, true, "top top");
      }
    };
    document.addEventListener("click", handleDocumentClick);
    const onResize = () => {
      ScrollSmoother.refresh(true);
    };
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("click", handleDocumentClick);
      window.removeEventListener("resize", onResize);
      smoother?.kill();
    };
  }, []);

  return (
    <>
      <header className="header">
        <a
          href="/#"
          className="navbar-title"
          aria-label="Barath Naidu Home"
          data-cursor="disable"
        >
          BN
        </a>
        <a
          href="mailto:barathnaidu222@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          barathnaidu222@gmail.com
        </a>
        <nav aria-label="Primary Navigation" className="navbar-nav">
          <ul>
            <li>
              <a data-href="#about" href="#about">
                <HoverLinks text="ABOUT" />
              </a>
            </li>
            <li>
              <a data-href="#skills" href="#skills">
                <HoverLinks text="SKILLS" />
              </a>
            </li>
            <li>
              <a data-href="#work" href="#work">
                <HoverLinks text="PROJECTS" />
              </a>
            </li>
            <li>
              <a data-href="#contact" href="#contact">
                <HoverLinks text="CONTACT" />
              </a>
            </li>
          </ul>
          <a
            href="/Barath_Naidu_Resume.pdf"
            download="Barath_Naidu_Resume.pdf"
            className="navbar-resume-btn"
            aria-label="Download Barath Naidu Resume PDF"
            data-cursor="disable"
          >
            <TbDownload aria-hidden="true" />
            <span>Resume</span>
          </a>
        </nav>
      </header>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
