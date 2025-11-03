"use client";

import gsap from "@/lib/gsapConfig";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLottie } from "../lottie/arrowLottie";
import { Button } from "../ui/button";
import { AtSign, Github, Headset, Linkedin, Mail } from "lucide-react";
import { Badge } from "../ui/badge";
import WaveMotion from "../shared/waveMotion";
import { Separator } from "../ui/separator";
import { MockDataTools } from "../mockdaata/dataTools";

export default function AboutMe() {
  const productRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rows = [
    MockDataTools.slice(0, 4), // baris 1: 4 item
    MockDataTools.slice(4, 7), // baris 2: 3 item
    MockDataTools.slice(7, 9), // baris 3: 2 item
  ];

  useEffect(() => {
    if (!productRef.current) return;

    // Scroll animation saat section muncul
    gsap.fromTo(
      productRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: productRef.current,
          start: "top 80%",
          end: "bottom 50%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  useEffect(() => {
    if (!imgRef.current) return;

    // Animasi gambar saat hover (keluar-masuk foto kecil)
    const smallImgs = imgRef.current.querySelectorAll(".small-img");

    if (hovered) {
      gsap.to(smallImgs, {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
      });
    } else {
      gsap.to(smallImgs, {
        opacity: 0,
        scale: 0,
        duration: 0.4,
        stagger: 0.1,
        ease: "back.in(1.7)",
      });
    }
  }, [hovered]);

  // tools badge
  useEffect(() => {
    rows.forEach((row, i) => {
      const rowEl = document.querySelector(`#tech-row-${i}`);
      if (!rowEl) return;

      // Ambil semua badge dalam baris
      const badges = rowEl.querySelectorAll(".tech-badge");

      gsap.from(badges, {
        opacity: 0,
        y: 30, // bergerak naik sedikit
        scale: 0.8, // bisa tambah efek scale kecil
        duration: 0.6,
        ease: "back.out(1.7)",
        stagger: 0.2, // muncul satu per satu
        scrollTrigger: {
          trigger: rowEl,
          start: "top 80%",
          end: "bottom 50%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }, [rows]);

  return (
    <>
      <section
        id="about"
        ref={productRef}
        className="w-full h-screen flex items-center justify-center bg-white dark:bg-black transition-colors"
      >
        <div className="relative flex justify-center m-20">
          <div className="relative flex flex-col items-center gap-12 max-w-5xl">
            {/* IMAGE WRAPPER */}
            <div
              ref={imgRef}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 z-0"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              {/* Main Image */}
              <div className="relative inline-block">
                {/* Gambar utama */}
                <Image
                  src="/alfi/alfi.png"
                  alt="alfi"
                  width={400}
                  height={500}
                  className="rounded-lg rotate-6 transition-transform duration-300"
                />
                <div className="absolute top-10 -right-67 flex items-center gap-2">
                  <ArrowLottie />
                  <div className="flex flex-col items-center">
                    {/* Button Call Me */}
                    <Button
                      variant="destructive"
                      size="lg"
                      className="rotate-6 text-lg px-6 py-4 flex items-center gap-2 bg-orange-400 dark:bg-orange-600 hover:bg-orange-500 dark:hover:bg-orange-700"
                    >
                      <Headset className="w-6 h-6" />
                      Call Me!
                    </Button>

                    {/* Badge sosial media */}
                    <div className="flex justify-center items-center gap-4 rotate-6 mt-4">
                      <Badge
                        variant="destructive"
                        className="px-3 py-3 bg-orange-400 dark:bg-orange-600 hover:bg-orange-500 dark:hover:bg-orange-700 "
                      >
                        <AtSign className="w-6 h-6" />
                      </Badge>
                      <Badge
                        variant="destructive"
                        className="px-3 py-3 bg-orange-400 dark:bg-orange-600 hover:bg-orange-500 dark:hover:bg-orange-700"
                      >
                        <Github className="w-6 h-6" />
                      </Badge>
                      <Badge
                        variant="destructive"
                        className="px-3 py-3 bg-orange-400 dark:bg-orange-600 hover:bg-orange-500 dark:hover:bg-orange-700"
                      >
                        <Linkedin className="w-6 h-6" />
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating images */}
              <div className="absolute -top-10 -left-16 small-img opacity-0 scale-0">
                <Image
                  src="/alfi/3.png"
                  alt="3"
                  width={120}
                  height={120}
                  className="rounded-lg shadow-lg"
                />
              </div>
              <div className="absolute -top-16 right-0 small-img opacity-0 scale-0">
                <Image
                  src="/alfi/4.png"
                  alt="4"
                  width={100}
                  height={100}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
            <div className="relative z-10 flex flex-col text-center overflow-hidden">
              <h4 className="bg-black py-3 px-2 rounded-t-full  text-white dark:text-black dark:bg-white text-center">
                ABOUT ALFI NUR DANIALIN
              </h4>
              <div className="bg-white dark:bg-black ">
                <p className="m-0 pt-2 text-justify text-black dark:text-white">
                  Hi, Im Alfi Nur Danialin, a fresh graduate of Informatics
                  Engineering with expertise in Front-End Development and
                  Design. I’m a creative and multi-skilled Front-End Developer
                  with a unique blend of technical development and visual design
                  skills.
                </p>
                <p className="mt-3 text-justify text-black dark:text-white">
                  Armed with a foundation of React.js and Tailwind CSS, I build
                  responsive and user-friendly interfaces. My design skills are
                  honed through years of experience creating branding assets,
                  digital content, and UI mockups using Figma, Adobe Photoshop,
                  and Canva. Passionate about delivering visually appealing and
                  highly functional user experiences, I thrive in collaborative
                  environments that blend creativity and precision.
                </p>
                <div className="absolute top-30 bg-orange-500 w-50 h-50 "></div>
              </div>
            </div>
          </div>
          <h1 className="font-bold text-8xl rotate-90 ">ABOUT ME</h1>
        </div>
      </section>

      <div className="mb-20 bg-white dark:bg-black ">
        <h1 className="text-center font-bold text-7xl mb-10">
          TECHNICAL SKILLS
        </h1>
        <div className="flex flex-col items-center gap-4 mb-20">
          {rows.map((row, i) => (
            <div
              key={i}
              id={`tech-row-${i}`} // <-- untuk scrolltrigger
              className={`flex justify-center gap-4 ${
                i === 1 ? "pl-6" : i === 2 ? "pl-12" : ""
              }`} // offset agar bentuk piramida
            >
              {row.map((tool) => (
                <Badge
                  key={tool.id}
                  className="tech-badge text-sm bg-black text-white dark:bg-white dark:text-black rounded-md flex items-center px-2 py-1"
                >
                  <Image
                    src={tool.icon}
                    alt={tool.alt}
                    width={20}
                    height={20}
                    className="inline-block mr-2 rounded-full"
                  />
                  {tool.name}
                </Badge>
              ))}
            </div>
          ))}
        </div>
        <WaveMotion />
      </div>
    </>
  );
}
