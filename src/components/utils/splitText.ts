import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Animation;
  split?: SplitText;
}

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

let fontsListenerAttached = false;

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (
    !fontsListenerAttached &&
    typeof document !== "undefined" &&
    document.fonts?.status !== "loaded"
  ) {
    fontsListenerAttached = true;
    document.fonts?.ready?.then(() => {
      setSplitText();
    });
  }
  if (window.innerWidth < 900) return;
  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  const TriggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const ToggleAction = "play pause resume reverse";

  paras.forEach((para: ParaElement) => {
    para.classList.add("visible");
    if (para.anim) {
      para.anim.progress(1).kill();
      para.anim = undefined;
    }
    if (para.split) {
      try {
        para.split.revert();
      } catch {
        // Ignore stale SplitText instance
      }
      para.split = undefined;
    }

    para.split = new SplitText(para, {
      type: "words",
    });

    if (!para.split.words?.length) return;

    para.anim = gsap.fromTo(
      para.split.words,
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 0.75,
        ease: "power3.out",
        y: 0,
        stagger: 0.015,
      }
    );
  });
  titles.forEach((title: ParaElement) => {
    if (title.anim) {
      title.anim.progress(1).kill();
      title.anim = undefined;
    }
    if (title.split) {
      try {
        title.split.revert();
      } catch {
        // Ignore stale SplitText instance
      }
      title.split = undefined;
    }

    title.split = new SplitText(title, {
      type: "chars,lines",
      linesClass: "split-line",
    });

    if (!title.split.chars?.length) return;

    title.anim = gsap.fromTo(
      title.split.chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
        stagger: 0.03,
      }
    );
  });
}
