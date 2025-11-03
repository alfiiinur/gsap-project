"use client";

import { useTheme } from "next-themes";
import { Button } from "../ui/button";
import { Moon, Sun } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsapConfig";

export const Navbar = () => {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // Scroll smooth ke section berdasarkan id
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // gsap

  useGSAP(() => {
    const navItems = gsap.timeline({
      scrollTrigger: {
        trigger: ".navbar",
        start: "bottom top",
      },
    });

    navItems.fromTo(
      ".navbar",
      { backgroundColor: "transparent" },
      {
        backgroundColor: "#00000050",
        backgroundFilter: "blur(10px",
        duration: 1,
        ease: "power1.inOut",
      }
    );
  });

  return (
    <div className="navbar fixed top-0 left-0 w-full flex items-center justify-between p-4 bg-white/70 dark:bg-black/70 backdrop-blur-md z-50">
      <h1 className="font-bold text-lg text-black dark:text-white">AlfiNur</h1>

      <div className="flex justify-center items-center gap-6 cursor-pointer text-black dark:text-white">
        <h1 onClick={() => scrollToSection("home")} className="hover:underline">
          Home
        </h1>
        <h1
          onClick={() => scrollToSection("about")}
          className="hover:underline"
        >
          About Me
        </h1>
        <h1
          onClick={() => scrollToSection("project")}
          className="hover:underline"
        >
          Project
        </h1>
        <h1
          onClick={() => scrollToSection("design")}
          className="hover:underline"
        >
          Design
        </h1>
        <h1
          onClick={() => scrollToSection("service")}
          className="hover:underline"
        >
          Service
        </h1>
        <h1
          onClick={() => scrollToSection("contact")}
          className="hover:underline"
        >
          Contact
        </h1>
      </div>

      <Button variant="outline" size="icon" onClick={toggleTheme}>
        <Sun className="h-[1.2rem] w-[1.2rem] transition-all dark:hidden" />
        <Moon className="hidden h-[1.2rem] w-[1.2rem] transition-all dark:block" />
        <span className="sr-only">Toggle theme</span>
      </Button>
    </div>
  );
};
