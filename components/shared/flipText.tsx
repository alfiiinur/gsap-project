"use client";

import gsap from "@/lib/gsapConfig";
import { useRef } from "react";

type FlipTextProps = {
  text: string;
  className?: string;
};

export const FlipText = ({ text, className = "" }: FlipTextProps) => {
  const textRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(textRef.current, {
      rotationX: 180,
      duration: 0.6,
      ease: "power2.inOut",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(textRef.current, {
      rotationX: 0,
      duration: 0.6,
      ease: "power2.inOut",
    });
  };

  return (
    <span
      ref={textRef}
      className={`inline-block cursor-pointer ${className}`}
      style={{
        display: "inline-block",
        transformStyle: "preserve-3d",
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {text}
    </span>
  );
};
