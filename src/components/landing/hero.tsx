import { ArrowRight } from "lucide-react";
import BackgroundPattern from "../background-pattern";
import MaxWidthWrapper from "../max-width-wrapper";
import { Button } from "../ui/button";

const Hero = () => {
  return (
    <MaxWidthWrapper className="relative mt-16 px-6 py-16 lg:px-8 lg:py-24">
      <BackgroundPattern className="-translate-x-1/2 absolute top-0 left-1/2 z-0 opacity-15 dark:invert" />
      <div className="absolute top-1/2 left-1/2 z-0 size-72 rounded-full bg-primary/20 blur-[50px]" />
      <div className="absolute top-1/3 left-1/3 z-0 size-36 rounded-full bg-[#FFBB1E]/50 blur-[50px] dark:bg-[#FFBB1E]/25" />
      <div className="relative z-[1] mx-auto max-w-4xl text-center">
        <div className="mb-6">
          <span className="rounded-full border border-violet-200 bg-violet-100 px-4 py-2 font-semibold text-sm text-violet-700 dark:border-violet-800 dark:bg-violet-950/50 dark:text-violet-300">
            AI-Powered Culture Assessment
          </span>
        </div>
        <h1 className="mb-6 font-bold text-5xl lg:text-7xl">
          Find Your Perfect
          <br />
          <span className="bg-gradient-to-r from-violet-600 to-orange-400 bg-clip-text text-transparent">
            Cultural Match
          </span>
        </h1>
        <p className="mb-8 text-muted-foreground text-xl leading-relaxed lg:text-2xl">
          Revolutionize your hiring process with AI-driven culture-fit assessments. Align candidates with your company
          values like never before.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Button size="lg" variant="default">
            Start Free Demo <ArrowRight />
          </Button>
          <Button size="lg" className="bg-[#FFBB1E] text-black hover:bg-[#FFBB1E]/85">
            Watch Video
          </Button>
        </div>
      </div>
    </MaxWidthWrapper>
  );
};

export default Hero;
