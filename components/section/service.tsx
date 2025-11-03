"use client";

import gsap from "@/lib/gsapConfig";
import { useLayoutEffect, useRef } from "react";
import { servicesData } from "../mockdaata/dataService";
import Image from "next/image";

export default function Service() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const columnsRef = useRef<Array<HTMLDivElement | null>>([]);

  // 2. Logika Animasi GSAP
  useLayoutEffect(() => {
    // Pastikan ref sudah terpasang
    if (
      !containerRef.current ||
      columnsRef.current.filter(Boolean).length === 0
    )
      return;

    // Filter out any null entries in the ref array
    const columns = columnsRef.current.filter(Boolean) as HTMLDivElement[];
    // Capture container ref locally to avoid ref-changed warnings in cleanup
    const container = containerRef.current as HTMLDivElement;

    // Store handlers so we can remove them on cleanup
    const enterHandlers = new Map<HTMLDivElement, EventListener>();
    let leaveHandler: EventListener | null = null;

    // Konteks GSAP untuk cleanup otomatis
    const ctx = gsap.context(() => {
      // Sembunyikan semua detail saat pertama kali load
      gsap.set(".service-details", { autoAlpha: 0, height: 0 });

      // Fungsi saat mouse masuk ke kolom
      const onColumnEnter = (hoveredColumn: HTMLDivElement) => {
        const details = hoveredColumn.querySelector(".service-details");

        // Kolom yang di-hover: melebar
        gsap.to(hoveredColumn, {
          width: "50%", // Lebar saat aktif
          duration: 1,
          ease: "power3.inOut",
        });

        // Detail di dalam kolom yang di-hover: muncul
        gsap.to(details, {
          autoAlpha: 1,
          height: "auto",
          duration: 0.8,
          ease: "power3.out",
          delay: 0.2, // Muncul setelah kolom sedikit melebar
        });

        // Kolom lain: menyusut
        columns.forEach((col) => {
          if (col !== hoveredColumn) {
            gsap.to(col, {
              width: "12.5%", // Lebar saat tidak aktif (50% / 4 kolom)
              duration: 1,
              ease: "power3.inOut",
            });
            // Sembunyikan detail kolom lain
            gsap.to(col.querySelector(".service-details"), {
              autoAlpha: 0,
              height: 0,
              duration: 0.5,
              ease: "power3.out",
            });
          }
        });
      };

      // Fungsi saat mouse keluar dari container
      const onContainerLeave = () => {
        // Reset semua kolom ke lebar awal
        gsap.to(columns, {
          width: "20%", // Lebar awal (100% / 5 kolom)
          duration: 1,
          ease: "power3.inOut",
        });
        // Sembunyikan semua detail
        gsap.to(".service-details", {
          autoAlpha: 0,
          height: 0,
          duration: 0.5,
          ease: "power3.out",
        });
      };

      // Terapkan event listeners (store handlers for removal)
      columns.forEach((col) => {
        const handler: EventListener = () => onColumnEnter(col);
        enterHandlers.set(col, handler);
        col.addEventListener("mouseenter", handler);
      });
      leaveHandler = () => onContainerLeave();
      // `container` is captured above and is guaranteed non-null here
      container.addEventListener("mouseleave", leaveHandler);
    }, containerRef); // Scope GSAP ke container

    // Cleanup saat komponen unmount
    return () => {
      // Remove DOM listeners we added
      columns.forEach((col) => {
        const handler = enterHandlers.get(col);
        if (handler) col.removeEventListener("mouseenter", handler);
      });
      if (container && leaveHandler) {
        container.removeEventListener("mouseleave", leaveHandler);
      }

      // Revert GSAP context
      ctx.revert();
    };
  }, []); // Hanya berjalan sekali saat mount

  // 3. Struktur JSX
  return (
    <section
      id="service"
      className="relative w-full min-h-screen bg-white dark:bg-black transition-colors text-black dark:text-white"
    >
      <div className="p-5">
        <h1 className="headline mt-20 font-bold leading-tight text-center">
          <span className="line block text-8xl">Our Services</span>
          <span className="line block text-lg mt-10">
            We offer a wide range of digital solutions to help your business
            thrive in the online world.
          </span>
        </h1>
      </div>

      {/* Container untuk kolom service */}
      <div className="mt-20">
        <div
          ref={containerRef}
          className="flex w-full h-[70vh] border-t border-b border-black dark:border-white"
        >
          {servicesData.map((service, index) => (
            <div
              key={service.id}
              // Tambahkan ref ke array
              ref={(el) => {
                columnsRef.current[index] = el;
              }}
              // Set lebar awal via style agar GSAP bisa menimpanya
              style={{ width: "20%" }}
              className={`service-column relative p-6 cursor-pointer overflow-hidden
                         ${
                           index > 0
                             ? "border-l border-black dark:border-white"
                             : ""
                         }`}
            >
              {/* Header Kolom (Selalu Terlihat) */}
              <div className="service-heading flex justify-between items-start mb-4">
                <span className="font-mono text-sm bg-orange-400 rounded-md p-2">
                  {service.id}
                </span>
                <h2 className="text-2xl font-bold uppercase tracking-wider text-right">
                  {service.title}
                </h2>
              </div>

              {/* Detail Kolom (Tersembunyi, Muncul saat Hover) */}
              <div className="service-details overflow-hidden">
                <ul className="mt-12 mb-6 space-y-2">
                  {service.sub.map((item) => (
                    <li key={item} className="font-mono text-base">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="my-6">
                  {/* Ganti dengan <Image> dari Next.js jika Anda menggunakannya */}
                  <Image
                    src={service.img}
                    alt={service.title}
                    width={200}
                    height={100}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <p className="text-sm leading-relaxed">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
