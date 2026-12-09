import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { smoother } from "../Navbar";

gsap.registerPlugin(SplitText);

export function initialFX() {
  document.body.style.overflowY = "auto";
  smoother.paused(false);
  document.getElementsByTagName("main")[0].classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 1,
  });

  const landingText = new SplitText(
    [".landing-info h3", ".landing-intro h2", ".landing-intro h1"],
    {
      type: "chars,lines",
      linesClass: "split-line",
    }
  );
  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 50, filter: "blur(3px)" },
    {
      opacity: 1,
      duration: 0.65,
      filter: "blur(0px)",
      ease: "power3.out",
      y: 0,
      stagger: 0.015,
      delay: 0.05,
    }
  );

  const TextProps = { type: "chars,lines", linesClass: "split-h2" };

  const landingText2 = new SplitText(".landing-h2-info", TextProps);
  gsap.fromTo(
    landingText2.chars,
    { opacity: 0, y: 50, filter: "blur(3px)" },
    {
      opacity: 1,
      duration: 0.65,
      filter: "blur(0px)",
      ease: "power3.out",
      y: 0,
      stagger: 0.015,
      delay: 0.05,
    }
  );

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      duration: 0.65,
      ease: "power2.out",
      y: 0,
      delay: 0.15,
    }
  );
  gsap.fromTo(
    [
      ".header",
      ".icons-section",
      ".nav-fade",
      ".landing-summary",
      ".landing-cta-group",
      ".landing-quick-links",
    ],
    { opacity: 0, y: 12 },
    {
      opacity: 1,
      y: 0,
      duration: 0.65,
      ease: "power2.out",
      delay: 0.1,
    }
  );

  const landingText3 = new SplitText(".landing-h2-info-1", TextProps);
  const landingText4 = new SplitText(".landing-h2-1", TextProps);
  const landingText5 = new SplitText(".landing-h2-2", TextProps);

  if (landingText3.chars?.length && landingText5.chars?.length) {
    gsap.set([landingText3.chars, landingText5.chars], { opacity: 0, y: 80 });
  }

  if (landingText2.chars?.length && landingText3.chars?.length) {
    LoopText(landingText2, landingText3);
  }
  if (landingText4.chars?.length && landingText5.chars?.length) {
    LoopText(landingText4, landingText5);
  }
}

function LoopText(Text1: SplitText, Text2: SplitText) {
  const tl = gsap.timeline({ repeat: -1 });
  const hold = 3.5;

  tl.to(Text1.chars, {
    y: -80,
    opacity: 0,
    duration: 0.9,
    ease: "power3.inOut",
    stagger: 0.05,
    delay: hold,
  })
    .fromTo(
      Text2.chars,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.inOut",
        stagger: 0.05,
        immediateRender: false,
      },
      "<0.15"
    )
    .to(Text2.chars, {
      y: -80,
      opacity: 0,
      duration: 0.9,
      ease: "power3.inOut",
      stagger: 0.05,
      delay: hold,
    })
    .fromTo(
      Text1.chars,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.inOut",
        stagger: 0.05,
        immediateRender: false,
      },
      "<0.15"
    );
}
