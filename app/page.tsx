"use client";

import Hero from "@/components/section/hero";
import { Design } from "@/components/section/design";
import Project from "@/components/section/project";
import AboutMe from "@/components/section/about";
import Service from "@/components/section/service";
import Contact from "@/components/section/contact";

export default function Home() {
  return (
    <div className="relative w-full min-h-screen">
      <Hero />
      <AboutMe />
      <Project />
      <Design />
      <Service />
      <Contact />
    </div>
  );
}
