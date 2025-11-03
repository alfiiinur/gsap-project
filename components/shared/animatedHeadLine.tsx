import { useSplitTextReveal } from "@/hooks/useTextReveal";
import { cn } from "@/lib/utils";
import { useRef } from "react";

export const AnimatedHeadline = ({
  text,
  className,
}: {
  text: string;
  className?: string;
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  useSplitTextReveal(ref);

  return (
    <div
      ref={ref}
      className="relative h-[90vh] flex items-center justify-center overflow-hidden"
    >
      <h1
        className={cn(
          "relative text-black dark:text-white text-[10vw] font-extrabold uppercase leading-none",
          className
        )}
      >
        {text.split("").map((char, i) => (
          <span key={i} className="inline-block relative overflow-hidden">
            {/* bagian atas */}
            <span className="split-top block">
              {char === " " ? "\u00A0" : char}
            </span>
            {/* bagian bawah */}
            <span className="split-bottom absolute top-0 left-0 block">
              {char === " " ? "\u00A0" : char}
            </span>
          </span>
        ))}
      </h1>
    </div>
  );
};
