"use client";

import gsap from "@/lib/gsapConfig";
import { useEffect, useRef, useState } from "react";

interface RollingTextProps {
  items: string[];
  interval?: number; // in seconds
  className?: string;
}

export function RollingText({
  items,
  interval = 2,
  className = "",
}: RollingTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, interval * 1000);

    return () => clearInterval(timer);
  }, [items.length, interval]);

  return <span className={className}>{items[currentIndex]}</span>;
}
