"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

type AccordionListProps = {
  shows: {
    nameProject: string;
    platform: string;
    duration: string;
    role: string;
    image: string; // pastikan tipe ini ada jika pakai tooltip gambar
  }[];
};

const AccordionList = ({ shows }: AccordionListProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Track mouse position for tooltip
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // GSAP animation
  useEffect(() => {
    if (!containerRef.current) return;

    const rows = gsap.utils.toArray<HTMLDivElement>(".show-row");
    if (rows.length === 0) return;

    gsap.from(rows, {
      opacity: 0,
      y: 50,
      stagger: 0.1,
      duration: 0.8,
      ease: "power3.out",
      clearProps: "opacity,y", // 👈 Penting: hapus inline style setelah animasi
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
        once: true, // hanya jalan sekali
      },
    });

    return () => {
      // Hapus semua ScrollTrigger saat unmount
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [shows]); // dependency pada shows agar aman jika data berubah

  return (
    <div ref={containerRef} className="relative w-full max-w-7xl mx-auto mt-10">
      {shows.map((show, index) => (
        <div
          key={index}
          className={`show-row flex items-center justify-between py-4 px-6 border-b border-gray-200 cursor-pointer transition-colors duration-200 hover:bg-red-200`}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <div className="flex-1 font-semibold">{show.nameProject}</div>
          <div className="flex-1 text-center">{show.platform}</div>
          <div className="flex-1 text-center">{show.duration}</div>
          <div className="flex-1 text-right">{show.role}</div>

          {/* Opsional: arrow hanya di baris pertama atau saat hover */}
          {hoveredIndex === index && (
            <ArrowRight className="ml-2 text-gray-600" />
          )}
        </div>
      ))}

      {/* Tooltip gambar saat hover (opsional) */}
      {hoveredIndex !== null && (
        <div
          className="pointer-events-none fixed z-50 transition-opacity duration-200"
          style={{
            top: mousePos.y + 20,
            left: mousePos.x + 20,
          }}
        >
          <div className="w-60 h-40 rounded-lg overflow-hidden shadow-lg border border-gray-300 bg-white">
            <Image
              src={shows[hoveredIndex]?.image || "/fallback.jpg"}
              alt={shows[hoveredIndex]?.nameProject || "Project"}
              width={240}
              height={160}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AccordionList;
