import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLoading } from "../../context/LoadingProvider";
import { setAllTimeline, setCharTimeline } from "../utils/GsapScroll";
import { setProgress } from "../Loading";

const Scene = () => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const imgReadyRef = useRef(false);
  const { setLoading, hasStarted } = useLoading();

  useEffect(() => {
    setCharTimeline(null, null);
    setAllTimeline();

    const onImgReady = () => {
      imgReadyRef.current = true;
    };

    const img = imgRef.current;
    if (img && img.complete) {
      imgReadyRef.current = true;
    } else if (img) {
      img.addEventListener("load", onImgReady, { once: true });
      img.addEventListener("error", onImgReady, { once: true });
    } else {
      imgReadyRef.current = true;
    }

    const onResize = () => {
      const workTrigger = ScrollTrigger.getById("work");
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger !== workTrigger) {
          trigger.kill();
        }
      });
      setCharTimeline(null, null);
      setAllTimeline();
    };

    window.addEventListener("resize", onResize);

    return () => {
      img?.removeEventListener("load", onImgReady);
      img?.removeEventListener("error", onImgReady);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let disposed = false;
    let startTimer: ReturnType<typeof setTimeout> | undefined;
    let lightTimer: ReturnType<typeof setTimeout> | undefined;
    const progress = setProgress((value) => setLoading(value));

    const finishLoading = () => {
      if (disposed) return;
      startTimer = setTimeout(() => {
        if (disposed) return;
        progress.loaded().then(() => {
          if (disposed) return;
          requestAnimationFrame(() => ScrollTrigger.refresh());
          lightTimer = setTimeout(() => {
            if (disposed) return;
            gsap.to(".character-rim", {
              opacity: 1,
              delay: 0.2,
              duration: 1.5,
            });
          }, 600);
        });
      }, 1100);
    };

    const img = imgRef.current;
    if (imgReadyRef.current || !img || img.complete) {
      finishLoading();
    } else {
      img.addEventListener("load", finishLoading, { once: true });
      img.addEventListener("error", finishLoading, { once: true });
    }

    return () => {
      disposed = true;
      clearTimeout(startTimer);
      clearTimeout(lightTimer);
      progress.cancel();
      img?.removeEventListener("load", finishLoading);
      img?.removeEventListener("error", finishLoading);
    };
  }, [hasStarted, setLoading]);

  return (
    <div className="character-container">
      <div className="character-model">
        <div className="character-rim"></div>
        <div className="profile-frame">
          <img
            ref={imgRef}
            src="/images/profile.png"
            alt="Barath Naidu"
            className="profile-photo"
          />
        </div>
      </div>
    </div>
  );
};

export default Scene;
