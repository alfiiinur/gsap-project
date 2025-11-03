"use client";

import { gsap } from "gsap";
import {
  ScrollTrigger,
  ScrollToPlugin,
  SplitText,
  MotionPathPlugin,
} from "gsap/all";

type GSAPWithInternal = typeof gsap & {
  _pluginsRegistered?: boolean;
};

if (
  typeof window !== "undefined" &&
  !(gsap as GSAPWithInternal)._pluginsRegistered
) {
  gsap.registerPlugin(
    ScrollTrigger,
    ScrollToPlugin,
    SplitText,
    MotionPathPlugin
  );
  (gsap as GSAPWithInternal)._pluginsRegistered = true;
  console.log("GSAP plugins registered");
}

export default gsap;
