"use client";

import gsap from "@/lib/gsapConfig";
import { ElementType } from "react";
import { useLayoutEffect, useRef } from "react";

interface AnimatedTextProps {
  text: string;
  el?: ElementType;
  className?: string;
  threshold?: number;
  stagger?: number;
  duration?: number;
  y?: number;
  start?: string;
}

export const ScrollText = ({
  text,
  el: Element = "h1",
  className = "",
  threshold = 0.5,
  stagger = 0.05,
  duration = 0.8,
  y = 100,
  start = "top 80%",
}: AnimatedTextProps) => {
  const textRef = useRef<HTMLElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);

  // Split text into letters and create refs for each
  const letters = text.split("").map((letter, index) => (
    <span
      key={index}
      ref={(el) => {
        if (el) lettersRef.current[index] = el;
      }}
      className="inline-block transform" // For GSAP transforms
      style={{ willChange: "transform" }} // Performance optimization
    >
      {letter === " " ? "\u00A0" : letter}
    </span>
  ));

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const el = textRef.current;
      if (!el) return;

      // Initial state
      gsap.set(el, { autoAlpha: 1 });
      gsap.set(lettersRef.current, {
        yPercent: y,
        opacity: 0,
      });

      // Create the scroll-triggered animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: start,
          toggleActions: "play none none reverse",
          markers: false,
        },
      });

      tl.to(lettersRef.current, {
        yPercent: 0,
        opacity: 1,
        duration: duration,
        stagger: stagger,
        ease: "power3.out",
        clearProps: "transform", // Clean up transforms after animation
      });

      // Advanced scroll-based parallax effect for each letter
      lettersRef.current.forEach((letter, i) => {
        if (!letter) return;

        gsap.to(letter, {
          scrollTrigger: {
            trigger: el,
            start: "top center",
            end: "bottom center",
            scrub: true,
            markers: false,
          },
          y: i % 2 === 0 ? 20 : -20, // Alternating up/down movement
          rotation: i % 2 === 0 ? 5 : -5, // Subtle rotation
          opacity: 1,
          ease: "none",
        });
      });
    }, textRef);

    return () => ctx.revert(); // Clean up animations
  }, [text, threshold, stagger, duration, y, start]);

  return (
    <Element
      className={`${className} overflow-hidden relative`}
      ref={textRef}
      style={{ visibility: "hidden" }}
      aria-label={text}
    >
      <span className="inline-block relative" aria-hidden="true">
        {letters}
      </span>
    </Element>
  );
};
