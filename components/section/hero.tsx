"use client";

import { useEffect, useRef } from "react";
import { Marque } from "../shared/marque";
import Image from "next/image";
import { CornerDownRight, MapPlusIcon } from "lucide-react";
import { Separator } from "../ui/separator";
import gsap from "@/lib/gsapConfig";
import { useScrambleText } from "@/hooks/useScrambleText";
import { reviews } from "../mockdaata/dataReviews";

export default function Hero() {
  const homeRef = useRef<HTMLDivElement>(null);
  const exploreRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  // --- GSAP SCRAMBLE ANIMATION ---
  useScrambleText(textRef);

  // --- HOVER ANIMATION UNTUK “LET’S EXPLORE” ---
  useEffect(() => {
    const el = exploreRef.current;
    if (!el) return;

    const h1 = el.querySelector("h1");
    const icon = el.querySelector("svg");

    const handleEnter = () => {
      gsap.to(h1, {
        scale: 1.1,
        color: "#22c55e",
        duration: 0.5,
        ease: "power2.inOut",
      });
      gsap.to(icon, {
        rotate: 25,
        duration: 0.5,
        ease: "power2.inOut",
      });
    };

    const handleLeave = () => {
      gsap.to(h1, {
        scale: 1,
        color: "#ffffff",
        duration: 0.5,
        ease: "power2.inOut",
      });
      gsap.to(icon, {
        rotate: 0,
        duration: 0.5,
        ease: "power2.inOut",
      });
    };

    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <>
      <section
        id="home"
        ref={homeRef}
        className=" w-full h-screen mt-16 bg-white dark:bg-black transition-colors"
      >
        <div className="absolute  z-1 max-w-7xl h-fit bg-white p-2 dark:bg-black rounded-br-[80px] ">
          <div className="m-2">
            <h1 className="font-extrabold text-8xl select-none">
              ALFI NUR DANIALIN
            </h1>
            <Marque reviews={reviews} size="md" />
          </div>
        </div>
        <div className="relative z-0 flex w-full h-screen bg-white dark:bg-black">
          {/* KIRI - TEKS */}
          <div className="flex flex-col justify-center items-center w-1/2 h-full">
            <h4 className="text-justify bg-orange-400 p-2 text-white font-semibold text-xl mb-5">
              Based On Indonesia
            </h4>

            <h1
              ref={textRef}
              className="text-6xl md:text-9xl font-bold text-center mb-10 select-none"
            >
              CREATIVE DESIGNER
            </h1>

            <div
              ref={exploreRef}
              className="flex justify-center items-center gap-3 border-b-4 border-black dark:border-white pb-2 cursor-pointer "
            >
              <CornerDownRight className="w-14 h-14 text-black dark:text-white" />
              <h1 className="font-bold text-4xl md:text-5xl">Let’s Explore</h1>
            </div>
          </div>

          {/* KANAN - GAMBAR */}
          <div className="relative w-1/2 h-full bg-transparent">
            <Image src="/noise/te.gif" alt="te" fill className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}
