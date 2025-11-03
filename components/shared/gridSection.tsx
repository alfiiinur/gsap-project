"use client";

import { ChevronDown, Link, Signpost } from "lucide-react";
import { CustomCard } from "./customCard";
import { FlipText } from "./flipText";
import { useEffect, useRef } from "react";
import gsap from "@/lib/gsapConfig";
import Image from "next/image";

export const GridSection = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const detail = detailRef.current;
    if (!card || !detail) return;

    // Set posisi awal card agar GSAP bisa transform dengan benar
    gsap.set(card, {
      transformOrigin: "center center",
      zIndex: 50,
    });

    // Timeline scrollTrigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: "top center",
        end: "+=200%",
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    });

    // Animasi membesar (pakai transform scale agar smooth)
    tl.to(card, {
      scale: 3, // ubah sesuai kebutuhan
      yPercent: 0,
      ease: "power2.inOut",
      duration: 2,
    });

    // Detail muncul setelah expand selesai
    tl.to(
      detail,
      {
        autoAlpha: 1,
        duration: 0,
      },
      "<" // muncul bersamaan dengan transform bg
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="w-full py-8 ">
      {/* Baris 1: 3 card (01, 02, 03) */}
      <div className="px-20 grid grid-cols-12 gap-4 mb-4">
        <div className="col-span-12 md:col-span-4 lg:col-span-3">
          <CustomCard
            number="01 / 06"
            title="40"
            className="bg-teal-900 h-[250px] md:h-[350px]"
          >
            <p className="text-sm opacity-90">
              digital magicians shattering your expectations.{" "}
              <a href="#" className="underline">
                Take a look behind the screens.
              </a>
            </p>
          </CustomCard>
        </div>
        <div className="col-span-12 md:col-span-4 lg:col-span-3">
          <CustomCard
            number="02 / 06"
            title="34"
            className="bg-gray-900 h-[250px] md:h-[350px]"
          >
            <p className="text-sm opacity-90">
              Fortune 500 companies who chose us...{" "}
              <a href="#" className="underline">
                View our work
              </a>
            </p>
          </CustomCard>
        </div>
        <div className="col-span-12 md:col-span-4 lg:col-span-3">
          <CustomCard
            image="/images/somo.jpg"
            className="h-[250px] md:h-[350px]"
          />
        </div>
        <div className="col-span-12 md:col-span-4 lg:col-span-3">
          <CustomCard
            image="/images/somo.jpg"
            className="h-[250px] md:h-[350px]"
          />
        </div>
      </div>

      {/* Baris 2: 3 card (04, 05, 06) */}
      <div className="px-20  grid grid-cols-12 gap-4 mb-4">
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <CustomCard
            number="04 / 06"
            title="Fintech Experts"
            className="bg-gray-900 h-[200px] md:h-[300px]"
          >
            <p className="text-sm opacity-90">
              Unlocking the future of finance...{" "}
              <a href="#" className="underline">
                How do we do it?
              </a>
            </p>
          </CustomCard>
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <CustomCard
            image="/images/event.jpg"
            className="h-[200px] md:h-[300px]"
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <CustomCard
            number="06 / 06"
            title="Masters of Telco"
            className="bg-yellow-400 text-black h-[200px] md:h-[300px]"
          >
            <p className="text-sm opacity-90">
              Transforming telco campaigns...{" "}
              <a href="#" className="underline">
                What's our secret?
              </a>
            </p>
          </CustomCard>
        </div>
      </div>

      {/* Baris 3: Card tambahan (HOT OR NOT) */}
      <div className="relative w-full py-8 overflow-hidden">
        <div className="grid grid-cols-12 gap-4 mb-4 relative z-10">
          <div
            ref={cardRef}
            className="col-span-12 md:col-span-6 lg:col-span-4 lg:col-start-5 flex justify-center"
          >
            <CustomCard
              image="/video/video1.mp4"
              className="h-[600px] w-[570px]"
            />
          </div>
        </div>
      </div>
      <div
        ref={detailRef}
        className="opacity-0 grid grid-cols-1 md:grid-cols-2 gap-10 items-center min-h-screen relative z-20 bg-black dark:bg-white"
      >
        {/* Kiri - Text */}
        <div>
          <h2 className="text-5xl font-bold mb-6">HOT OR NOT PROJECT</h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            “Hot or Not” merges digital craftsmanship with raw aesthetic. The
            campaign focuses on playful identity, minimalist composition, and
            modern textures — blending warmth and structure seamlessly.
          </p>
          <button className="mt-6 bg-teal-500 hover:bg-teal-400 text-black px-6 py-3 rounded-md font-semibold transition-all">
            View Full Project →
          </button>
        </div>

        {/* Kanan - Image */}
        <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden rounded-xl shadow-lg">
          <Image
            src="/alfi/alfi.png"
            alt="Project Preview"
            fill
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    </div>
  );
};
