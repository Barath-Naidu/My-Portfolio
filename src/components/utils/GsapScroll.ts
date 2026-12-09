import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let charTimelines: gsap.core.Timeline[] = [];
let allTimeline: gsap.core.Timeline | undefined;

export function setCharTimeline(
  character?: THREE.Object3D<THREE.Object3DEventMap> | null,
  camera?: THREE.PerspectiveCamera | null
) {
  void character;
  void camera;
  charTimelines.forEach((tl) => tl.kill());
  charTimelines = [];

  gsap.set(".character-model", {
    clearProps: "transform,opacity,visibility,pointerEvents",
  });
  gsap.set(".landing-container", { opacity: 1, y: "0%" });
  gsap.set(".about-me", { opacity: 1, y: "0%" });

  if (window.innerWidth > 1024) {
    const tl1 = gsap.timeline({
      scrollTrigger: {
        trigger: ".landing-section",
        start: "25% top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
        onLeaveBack: () => {
          gsap.set(".landing-container", { opacity: 1, y: "0%" });
        },
      },
    });
    tl1.fromTo(
      ".landing-container",
      { y: "0%", opacity: 1 },
      { y: "18%", opacity: 0.25, duration: 1 },
      0
    );
    charTimelines.push(tl1);
  }
}

export function setAllTimeline() {
  allTimeline?.kill();
  const careerTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".career-section",
      start: "top 30%",
      end: "100% center",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  allTimeline = careerTimeline;
  careerTimeline
    .fromTo(
      ".career-timeline",
      { maxHeight: "10%" },
      { maxHeight: "100%", duration: 0.5 },
      0
    )
    .fromTo(
      ".career-timeline",
      { opacity: 0 },
      { opacity: 1, duration: 0.1 },
      0
    )
    .fromTo(
      ".career-info-box",
      { opacity: 0 },
      { opacity: 1, stagger: 0.1, duration: 0.5 },
      0
    )
    .fromTo(
      ".career-dot",
      { animationIterationCount: "infinite" },
      {
        animationIterationCount: "1",
        delay: 0.3,
        duration: 0.1,
      },
      0
    );

  gsap.set(".career-section", { y: 0 });
}
