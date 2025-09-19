import { ChevronRight } from "lucide-react";
import MaxWidthWrapper from "../max-width-wrapper";
import { Button } from "../ui/button";

const Banner = () => {
  return (
    <MaxWidthWrapper id="demo" className="px-6 py-16 lg:px-8">
      <div className="w-full rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50/50 to-orange-50/50 p-8 text-center backdrop-blur-sm lg:p-12 dark:border-violet-800 dark:from-violet-950/20 dark:to-orange-950/20">
        <h2 className="mb-4 font-bold text-4xl lg:text-5xl">Ready to Transform Your Hiring?</h2>
        <p className="mx-auto mb-8 max-w-2xl text-muted-foreground text-xl">
          Join forward-thinking companies who are already using AI-powered culture-fit assessments to build stronger,
          more aligned teams.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Button size="lg" variant="default">
            Schedule Demo <ChevronRight />
          </Button>
          <Button size="lg" className="bg-[#FFBB1E] text-black hover:bg-[#FFBB1E]/85">
            Learn More
          </Button>
        </div>
      </div>
    </MaxWidthWrapper>
  );
};

export default Banner;
