import { reviewsDesignMarque } from "../mockdaata/dataDesignMarque";
import { AnimatedHeadline } from "../shared/animatedHeadLine";
import { GridSection } from "../shared/gridSection";
import { Marque } from "../shared/marque";
import { Button } from "../ui/button";

export const Design = () => {
  return (
    <section
      id="design"
      className=" w-full min-h-screen  dark:bg-black transition-colors bg-white"
    >
      <div className="p-20 flex justify-between items-center ">
        {/* <AnimatedHeadline text="Design Portofolio" className="text-8xl" /> */}
        <h1 className="font-bold text-9xl mt-20">Design Portofolio</h1>
        <div className="rotate-45">
          <p className="font-semibold text-xl ">
            Collection of <br />
            Design{" "}
            <span className="text-orange-400 italic underline underline-offset-4">
              Result
            </span>
          </p>
          <Button className="bg-black text-white mt-3">All Design</Button>
        </div>
      </div>
      <Marque reviews={reviewsDesignMarque} size="6xl" />
      <div>
        <GridSection />
      </div>
    </section>
  );
};
