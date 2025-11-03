"use client";

import gsap from "@/lib/gsapConfig";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MockDataTools } from "../mockdaata/dataTools";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";

export default function WaveMotion() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);
  const tweensRef = useRef<gsap.core.Tween[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const setItemRef = (el: HTMLDivElement | null, index: number) => {
    if (el) itemsRef.current[index] = el;
  };

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const svg = svgRef.current;
    const path = svg.querySelector("path");
    if (!path) return;

    const itemCount = MockDataTools.length;
    const spacing = 200;

    itemsRef.current.forEach((item, i) => {
      gsap.set(item, { x: -spacing * (i + 1), y: 0 });

      const tween = gsap.to(item, {
        motionPath: {
          path: path,
          autoRotate: true,
          align: path,
          alignOrigin: [0.5, 0.5],
        },
        duration: 8,
        ease: "none",
        repeat: -1,
        delay: i * 0.3,
        onUpdate: () => {
          const rect = item.getBoundingClientRect();
          if (rect.left > window.innerWidth) {
            gsap.set(item, { x: -spacing * itemCount, y: 0 });
          }
        },
      });

      tweensRef.current.push(tween);
    });
  }, []);

  // Fungsi untuk sembunyikan semua popup
  const hideAllPopups = () => {
    itemsRef.current.forEach((item) => {
      const popup = item.querySelector(".popup");
      if (popup) {
        gsap.to(popup, {
          scale: 0,
          opacity: 0,
          duration: 0.3,
          ease: "back.in(1.7)",
        });
      }
    });
  };

  const handleMouseEnterItem = (index: number) => {
    setHoveredIndex(index);
    // pause semua animasi
    tweensRef.current.forEach((t) => t.pause());
    // sembunyikan popup semua dulu
    hideAllPopups();

    const popup = itemsRef.current[index].querySelector(".popup");
    if (popup) {
      gsap.fromTo(
        popup,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
      );
    }
  };

  const handleMouseLeaveContainer = () => {
    setHoveredIndex(null);
    // resume semua animasi
    tweensRef.current.forEach((t) => t.play());
    // sembunyikan popup semua
    hideAllPopups();
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-70 overflow-hidden bg-transparent"
      onMouseLeave={handleMouseLeaveContainer} // hover keluar container
    >
      {/* SVG Path */}
      <Image
        src="/gawang/gawang1.png"
        alt="gawang"
        width={200}
        height={100}
        className="absolute top-0 left-0 z-10"
      />
      <svg
        ref={svgRef}
        className="absolute pointer-events-none"
        width="100%"
        height="100%"
        viewBox="0 0 1000 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 0 50 Q 100 20, 200 50 Q 300 80, 400 50 Q 500 20, 600 50 Q 700 80, 800 50 Q 900 20, 1000 50"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
      </svg>
      <Image
        src="/gawang/gawang2.png"
        alt="gawang"
        width={200}
        height={100}
        className="absolute top-0 right-0 z-10"
      />

      {/* Items */}
      {MockDataTools.map((tool, i) => (
        <div
          key={tool.id}
          ref={(el) => setItemRef(el, i)}
          className="absolute flex flex-col items-center cursor-pointer"
          style={{ willChange: "transform" }}
          onMouseEnter={() => handleMouseEnterItem(i)}
        >
          {/* Popup */}
          <div className="popup absolute -top-16 w-36 p-2 bg-white dark:bg-black text-center rounded-lg shadow-lg scale-0 opacity-0 pointer-events-none z-50">
            <Badge className="text-sm rotate-0 bg-white text-dark dark:bg-black dark:text-white">
              {tool.name}
            </Badge>
            <Separator className="my-1" />
            <div className=" flex justify-center items-center gap-3 p-1">
              <Image
                src={tool.icon}
                alt={tool.alt}
                width={50}
                height={50}
                className="rounded-full"
              />
              <span>
                <Badge className="text-sm rotate-0 bg-orange-400 text-dark dark:bg-orange-600 dark:text-white rounded-md">
                  {tool.time}
                </Badge>
                years
              </span>
            </div>
          </div>

          {/* Icon */}
          <div className="rounded-md shadow-lg bg-white p-1">
            <Image
              src={tool.icon}
              alt={tool.alt}
              width={40}
              height={40}
              className="rounded-full"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
