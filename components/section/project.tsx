"use client";

import gsap from "@/lib/gsapConfig";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AccordionList from "../shared/accordionList";
import { DataAccordion } from "../mockdaata/dataAccordion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { FlipText } from "../shared/flipText";
import { LightSpotEffect } from "../lottie/lampEffect";
import { LampDemo } from "../lottie/lampEffectLine";

export default function Project() {
  const aboutRef = useRef<HTMLDivElement>(null);
  const headLineRef = useRef<HTMLHeadingElement>(null);
  const lightSectionRef = useRef<HTMLDivElement>(null);
  const [isLightOn, setIsLightOn] = useState(false);

  // === Animasi teks di section pertama ===
  useEffect(() => {
    const about = aboutRef.current;
    const lines = headLineRef.current?.querySelectorAll(".line");
    if (!about || !lines?.length) return;

    const animation = gsap.fromTo(
      lines,
      { rotateX: -100, opacity: 0, y: 50 },
      {
        rotateX: 0,
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: about,
          start: "top 80%",
          end: "bottom 30%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => animation.kill();
  }, []);

  // === Aktifkan / matikan lampu ===
  useEffect(() => {
    const section = lightSectionRef.current;
    if (!section) return;

    const content = section.querySelector(".container");

    ScrollTrigger.create({
      trigger: section,
      start: "top 50%",
      end: "bottom 50%",
      onEnter: () => {
        gsap.to(content, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      },
      onLeave: () => {
        gsap.to(content, {
          opacity: 0,
          y: 50,
          duration: 0.8,
          ease: "power3.out",
        });
      },
      onEnterBack: () => {
        gsap.to(content, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      },
      onLeaveBack: () => {
        gsap.to(content, {
          opacity: 0,
          y: 50,
          duration: 0.8,
          ease: "power3.out",
        });
      },
    });
  }, []);

  // === 🌗 Efek transisi background antar section ===
  useEffect(() => {
    const section = lightSectionRef.current;
    if (!section) return;

    ScrollTrigger.create({
      trigger: section,
      start: "top 50%",
      end: "bottom 50%",
      onEnter: () => {
        gsap.to(":root", {
          "--bg-color": "#000000",
          "--text-color": "#ffffff",
          duration: 1.2,
          ease: "power2.out",
        });
      },
      onLeave: () => {
        gsap.to(":root", {
          "--bg-color": "#ffffff",
          "--text-color": "#000000",
          duration: 1.2,
          ease: "power2.out",
        });
      },
      onEnterBack: () => {
        gsap.to(":root", {
          "--bg-color": "#000000",
          "--text-color": "#ffffff",
          duration: 1.2,
          ease: "power2.out",
        });
      },
      onLeaveBack: () => {
        gsap.to(":root", {
          "--bg-color": "#ffffff",
          "--text-color": "#000000",
          duration: 1.2,
          ease: "power2.out",
        });
      },
    });
  }, []);

  return (
    <>
      {/* ===== Section 1: Project List ===== */}
      <section
        id="project"
        ref={aboutRef}
        className="project-card opacity-0 translate-y-10  relative w-full h-screen bg-[--bg-color)] text-[--text-color)] transition-all duration-700"
      >
        <div className="p-5">
          <h1
            ref={headLineRef}
            className="headline mt-20 font-bold leading-tight text-center"
          >
            <span className="line block text-8xl">List Project</span>
            <span className="line block text-lg mt-10">
              # Explore a collection of my work. Use the filters to view
              projects by category #
            </span>
          </h1>
        </div>

        <AccordionList shows={DataAccordion} />

        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-full max-w-7xl flex justify-between items-center px-10">
          <span className="opacity-70">PROJECT</span>
          <div className="flex flex-row items-center gap-2 group">
            <ChevronDown className="w-4 h-4 animate-bounce" />
            <FlipText
              text="SCROLL TO EXPLORE"
              className="font-normal text-sm animate-bounce"
            />
          </div>
          <span className="opacity-70">ALFI NUR</span>
        </div>
      </section>

      {/* ===== Section 2: Lamp Effect ===== */}
      <section
        id="light-spot"
        ref={lightSectionRef}
        className="relative w-full h-screen flex items-center justify-center bg-[--bg-color)] text-[--text-color)] transition-colors duration-700"
      >
        <LightSpotEffect
          isActive={isLightOn}
          onToggle={() => setIsLightOn(false)}
        />

        <div className="relative z-20 container mx-auto max-w-6xl px-5 text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="overflow-hidden rounded-lg shadow-lg">
              <Image
                src={
                  "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='1200'%20height='700'%3E%3Crect%20width='100%25'%20height='100%25'%20fill='%23111111'/%3E%3Ctext%20x='50%25'%20y='50%25'%20dominant-baseline='middle'%20text-anchor='middle'%20fill='%23fff'%20font-size='36'%3EProject%20Showcase%3C/text%3E%3C/svg%3E"
                }
                alt="Project preview"
                width={1200}
                height={700}
                className="w-full h-auto block"
              />
            </div>

            <div>
              <h2 className="text-4xl font-bold mb-4">Featured Project</h2>
              <p className="opacity-80 mb-6">
                Spotlight on one of my highlighted works — showing layout,
                motion, and design clarity. Scroll through to explore more of my
                creations.
              </p>

              <div className="flex items-center gap-4 justify-center">
                <button className="px-6 py-3 bg-white text-black rounded-md">
                  View Case Study
                </button>
                <button className="px-4 py-3 border border-gray-400 rounded-md">
                  More Projects
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
