// File: components/Marque.tsx

import { cn } from "@/lib/utils";
import { Marquee } from "../ui/marquee";
import { ReviewCard } from "./cardhero";

type Review = {
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
};

type MarqueProps = {
  reviews: Review[];
  size?: "sm" | "md" | "lg" | "6xl";
};

export const Marque = ({ reviews, size = "md" }: MarqueProps) => {
  const firstRow = reviews.slice(0, Math.floor(reviews.length / 2) + 3);

  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <div className="w-fit">
        <Marquee pauseOnHover className="[--duration:20s]">
          {firstRow.map((review) => (
            <ReviewCard
              key={review.name}
              name={review.name}
              size={review.size || size}
            />
          ))}
        </Marquee>
      </div>
    </div>
  );
};
