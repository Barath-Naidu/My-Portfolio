import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let flickerInterval: ReturnType<typeof setInterval> | undefined;
let flickerTimeline: gsap.core.Timeline | undefined;
let charTimelines: gsap.core.Timeline[] = [];
let charGuards: ScrollTrigger[] = [];
let allTimeline: gsap.core.Timeline | undefined;

export function setCharTimeline(
  character: THREE.Object3D<THREE.Object3DEventMap> | null,
  camera: THREE.PerspectiveCamera | null
) {
  if (flickerInterval) clearInterval(flickerInterval);
  flickerTimeline?.kill();
  charTimelines.forEach((tl) => tl.kill());
  charTimelines = [];
  charGuards.forEach((st) => st.kill());
  charGuards = [];

  let intensity: number = 0;
  if (character) {
    flickerInterval = setInterval(() => {
      intensity = Math.random();
    }, 200);
  }

  if (window.scrollY < 10) {
    gsap.set(".character-model", {
      x: "0%",
      y: "0%",
      scale: 1,
      opacity: 1,
      visibility: "visible",
      clearProps: "pointerEvents",
    });
    gsap.set(".landing-container", { opacity: 1, y: "0%" });
    gsap.set(".about-me", { opacity: 1, y: "0%" });
  }

  const tl1 = gsap.timeline({
    scrollTrigger: {
      trigger: ".landing-section",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
      onEnter: () => gsap.set(".character-model", { visibility: "visible" }),
      onEnterBack: () => gsap.set(".character-model", { visibility: "visible" }),
      onLeaveBack: () => {
        gsap.set(".landing-container", { opacity: 1, y: "0%" });
        gsap.set(".character-model", {
          x: "0%",
          y: "0%",
          scale: 1,
          opacity: 1,
          visibility: "visible",
        });
      },
    },
  });
  const tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-section",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
      onEnter: () => gsap.set(".character-model", { visibility: "visible" }),
      onEnterBack: () => gsap.set(".character-model", { visibility: "visible" }),
      onLeaveBack: () => {
        gsap.set(".about-me", { opacity: 1, y: "0%" });
      },
    },
  });
  const tl3 = gsap.timeline({
    scrollTrigger: {
      trigger: ".career-section",
      start: "top 65%",
      end: "top 20%",
      scrub: true,
      invalidateOnRefresh: true,
      onEnter: () => {
        gsap.set(".character-model", { visibility: "visible" });
      },
      onLeave: () => {
        gsap.set(".character-model", {
          y: "-105%",
          opacity: 0,
          visibility: "hidden",
          pointerEvents: "none",
        });
      },
      onEnterBack: () => {
        gsap.set(".character-model", { visibility: "visible" });
      },
    },
  });
  const lowerSectionsGuard = ScrollTrigger.create({
    trigger: ".career-section",
    endTrigger: ".contact-section",
    start: "top 20%",
    end: "bottom+=500 bottom",
    invalidateOnRefresh: true,
    onEnter: () => {
      gsap.set(".character-model", {
        opacity: 0,
        visibility: "hidden",
        pointerEvents: "none",
      });
    },
    onEnterBack: () => {
      gsap.set(".character-model", {
        opacity: 0,
        visibility: "hidden",
        pointerEvents: "none",
      });
    },
    onLeaveBack: () => {
      gsap.set(".character-model", {
        visibility: "visible",
      });
    },
  });
  charTimelines.push(tl1, tl2, tl3);
  charGuards.push(lowerSectionsGuard);

  let screenLight: THREE.Mesh | null = null;
  let monitor: THREE.Mesh | null = null;
  for (const object of character?.children ?? []) {
    if (object.name === "Plane004" || object.name === "Plane.004") {
      for (const child of object.children) {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
        if (!mat) continue;
        mat.transparent = true;
        mat.opacity = 0;
        if (mat.name === "Material.027") {
          monitor = mesh;
          mat.color.set("#FFFFFF");
        }
      }
    }
    if (object.name === "screenlight") {
      const mesh = object as THREE.Mesh;
      const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
      if (!mat) continue;
      mat.transparent = true;
      mat.opacity = 0;
      mat.emissive.set("#C8BFFF");
      flickerTimeline = gsap
        .timeline({ repeat: -1, repeatRefresh: true })
        .to(mat, {
          emissiveIntensity: () => intensity * 8,
          duration: () => Math.random() * 0.6,
          delay: () => Math.random() * 0.1,
        });
      screenLight = mesh;
    }
  }
  const neckBone = character?.getObjectByName("spine005");
  if (window.innerWidth > 1024) {
    tl1
      .fromTo(
        ".character-model",
        { x: "0%", y: "0%", scale: 1, opacity: 1 },
        { x: "-25%", y: "0%", scale: 1, opacity: 1, duration: 1 },
        0
      )
      .fromTo(
        ".landing-container",
        { opacity: 1 },
        { opacity: 0, duration: 0.45, delay: 0.1 },
        0
      )
      .fromTo(
        ".landing-container",
        { y: "0%" },
        { y: "40%", duration: 0.8 },
        0
      )
      .fromTo(".about-me", { y: "-50%" }, { y: "0%" }, 0);

    if (character && camera) {
      tl1
        .fromTo(character.rotation, { y: 0 }, { y: 0.7, duration: 1 }, 0)
        .fromTo(camera.position, { z: 24.7 }, { z: 22 }, 0);
    }

    tl2
      .fromTo(
        ".about-me",
        { y: "0%" },
        { y: "25%", duration: 6, immediateRender: false },
        0
      )
      .fromTo(
        ".about-me",
        { opacity: 1 },
        { opacity: 0, delay: 2.5, duration: 2, immediateRender: false },
        0
      )
      .fromTo(
        ".character-model",
        { x: "-25%", y: "0%", scale: 1, pointerEvents: "inherit" },
        {
          x: "-5%",
          y: "4%",
          scale: 0.85,
          pointerEvents: "none",
          delay: 1.5,
          duration: 4.5,
          immediateRender: false,
        },
        0
      )
      .fromTo(
        ".what-box-in",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 2, delay: 2, immediateRender: false },
        0
      )
      .fromTo(
        ".character-rim",
        { opacity: 1 },
        { opacity: 0, duration: 5, delay: 2, immediateRender: false },
        0.3
      );

    if (character && camera) {
      tl2
        .to(
          camera.position,
          { z: 75, y: 8.4, duration: 6, delay: 2, ease: "power3.inOut" },
          0
        )
        .to(character.rotation, { y: 0.92, x: 0.12, delay: 3, duration: 3 }, 0);
    }
    if (neckBone) {
      tl2.to(neckBone.rotation, { x: 0.6, delay: 2, duration: 3 }, 0);
    }
    if (monitor?.material) {
      tl2
        .to(monitor.material, { opacity: 1, duration: 0.8, delay: 3.2 }, 0)
        .fromTo(
          monitor.position,
          { y: -10, z: 2 },
          { y: 0, z: 0, delay: 1.5, duration: 3, immediateRender: false },
          0
        );
    }
    if (screenLight?.material) {
      tl2.to(screenLight.material, { opacity: 1, duration: 0.8, delay: 4.5 }, 0);
    }

    tl3
      .fromTo(
        ".character-model",
        { y: "4%", opacity: 1 },
        {
          y: "-105%",
          opacity: 0,
          duration: 1,
          ease: "none",
          immediateRender: false,
        },
        0
      );

    if (character) {
      tl3.to(character.rotation, { x: -0.04, duration: 2, delay: 1 }, 0);
    }
  } else {
    const tM2 = gsap.timeline({
      scrollTrigger: {
        trigger: ".what-box-in",
        start: "top 80%",
        end: "bottom top",
      },
    });
    tM2.fromTo(
      ".what-box-in",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.4 },
      0
    );
    charTimelines.push(tM2);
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
