"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import gsap from "@/lib/gsapConfig";
import { Separator } from "../ui/separator";
import { RollingText } from "../text-animate/rollingText";
import { ScrollText } from "../text-animate/scrollText";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const formRef = useRef<HTMLFormElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Initial animation for the form
      gsap.from(".contact-animate", {
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center+=100",
          end: "bottom center",
        },
      });

      // Subtle hover animation for input fields
      gsap.utils.toArray<HTMLElement>(".input-animate").forEach((input) => {
        gsap.to(input, {
          scale: 1,
          duration: 0.3,
          paused: true,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically handle the form submission
    // For now, we'll just console.log the data
    console.log(formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section
      ref={containerRef}
      id="contact"
      className="relative w-full min-h-screen bg-background py-20 px-4 md:px-0"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 contact-animate">
          <div className="flex justify-center items-center mb-6">
            <h1 className="text-2xl md:text-4xl font-bold  ">
              Let&apos;s Discuss Your{" "}
            </h1>

            <RollingText
              items={["PROJECT", "AGENCY", "UMKM", "DESIGN"]}
              interval={2} // ganti setiap 2 detik
              className="ml-4 text-white bg-orange-400 px-2 py-1 text-2xl md:text-4xl font-bold "
            />
          </div>
          <ScrollText
            text="Great Design"
            className="text-6xl md:text-8xl font-bold my-6"
            duration={1}
            stagger={0.05}
            y={50}
            start="top 80%"
          />

          <div className="flex justify-center items-center gap-10 italic text-lg">
            <span>S</span>
            <span>T</span>
            <span>A</span>
            <span>R</span>
            <span>T</span>
            <span>W</span>
            <span>O</span>
            <span>R</span>
            <span>K</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold my-6">
            WITH OUR COLLABORATION
          </h1>
          <p className="text-muted-foreground text-md md:text-md max-w-lg mx-auto">
            Have an idea? Let&apos;s bring it to life. Fill out the form below
            and we&apos;ll get back to you within 24 hours.
          </p>
        </div>

        {/* Contact Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Form Section */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-6 contact-animate"
          >
            <div className="space-y-4">
              <div className="input-animate">
                <label className="text-sm font-medium mb-2 block">
                  Your Name
                </label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="ALFI NUR"
                  className="w-full bg-secondary/50 border-none"
                  required
                />
              </div>

              <div className="input-animate">
                <label className="text-sm font-medium mb-2 block">
                  Email Address
                </label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alfinurdanialin@gmail.com"
                  className="w-full bg-secondary/50 border-none"
                  required
                />
              </div>

              <div className="input-animate">
                <label className="text-sm font-medium mb-2 block">
                  Subject
                </label>
                <Input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Discussion"
                  className="w-full bg-secondary/50 border-none"
                  required
                />
              </div>

              <div className="input-animate">
                <label className="text-sm font-medium mb-2 block">
                  Message
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  className="w-full min-h-[200px] bg-secondary/50 border-none"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 px-8 bg-primary text-primary-foreground rounded-lg
                     hover:bg-primary/90 transition-colors duration-300
                     font-medium text-lg contact-animate"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="contact-animate">
              <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Ready to start your next project? We&apos;d love to hear from
                  you!
                </p>
                <p>Our team typically responds within 24 hours.</p>
              </div>
            </div>

            <div className="space-y-6 contact-animate">
              <div>
                <h4 className="text-lg font-semibold mb-2">Email</h4>
                <p className="text-muted-foreground">
                  alfinurdanialin900@gmail.com
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-2">Phone</h4>
                <p className="text-muted-foreground">081217221460</p>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-2">Location</h4>
                <p className="text-muted-foreground">INDONESIA</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="contact-animate">
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {/* Add your social media links here */}
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Twitter
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
