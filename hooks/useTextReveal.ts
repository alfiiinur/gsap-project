import gsap from "@/lib/gsapConfig";
import { useEffect } from "react";

export const useSplitTextReveal = (targetRef: React.RefObject<HTMLElement>) => {
  useEffect(() => {
    if (!targetRef.current) return;

    const element = targetRef.current;
    const topLetters = element.querySelectorAll(".split-top");
    const bottomLetters = element.querySelectorAll(".split-bottom");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: "top center",
        end: "bottom top",
        pin: true,
        scrub: false,
        toggleActions: "play reverse play reverse",
      },
    });

    // animasi dua arah dari tengah
    tl.fromTo(
      topLetters,
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.05,
        ease: "power4.out",
      }
    ).fromTo(
      bottomLetters,
      { yPercent: -100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.05,
        ease: "power4.out",
      },
      "<" // dijalankan bersamaan
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
      tl.kill();
    };
  }, [targetRef]);
};
