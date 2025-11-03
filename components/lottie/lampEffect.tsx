"use client";

import { useEffect, useRef } from "react";
import { Spotlight } from "../ui/spotlight";
import { TextGenerateEffect } from "../ui/text-generate-effect";
import { motion, AnimatePresence } from "framer-motion";

type LightSpotEffectProps = {
  isActive: boolean;
  onToggle: () => void;
};

export const LightSpotEffect = ({
  isActive,
  onToggle,
}: LightSpotEffectProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive || !containerRef.current) return;
  }, [isActive]);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none"
        >
          {/* Spotlight */}
          <Spotlight
            className="-top-40 left-0 md:left-60 md:-top-20"
            fill="hsl(200, 80%, 50%)"
          />

          {/* Text overlay */}
          <div className="relative z-10 text-center">
            <TextGenerateEffect
              words="Build lamps the right way"
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-gray-300 text-lg"
            >
              Illuminating creativity through code.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
