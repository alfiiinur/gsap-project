"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";

interface LottieProps {
  src: string;
  width?: number;
  height?: number;
  loop?: boolean;
  autoplay?: boolean;
}

export const LottieTemp = ({
  src,
  width = 100,
  height = 100,
  loop = true,
  autoplay = true,
}: LottieProps) => {
  return (
    <>
      <DotLottieReact
        src={src}
        loop={loop}
        autoplay={autoplay}
        style={{ width, height }}
      />
    </>
  );
};
