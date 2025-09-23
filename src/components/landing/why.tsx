import { CheckCircle } from "lucide-react";
import { benefits } from "@/lib/constants";
import MaxWidthWrapper from "../max-width-wrapper";

const Why = () => {
  return (
    <MaxWidthWrapper id="benefits" className="px-6 py-16 lg:px-8">
      <div className="grid items-start justify-start gap-12 lg:grid-cols-2">
        <div className="h-full rounded-2xl border bg-card/50 p-8 backdrop-blur-sm">
          <div className="mb-6 rounded-lg border border-violet-100 bg-gradient-to-r from-violet-50 to-orange-50 p-6 dark:border-violet-800 dark:from-violet-950/30 dark:to-orange-950/30">
            <h3 className="mb-2 font-semibold text-2xl">Culture-Fit Score</h3>
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-blue-600 to-pink-500 bg-clip-text font-bold text-4xl text-transparent">
                87%
              </div>
              <div className="font-semibold text-green-600 dark:text-green-400">
                Excellent Match
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span>Values Alignment</span>
              <span className="font-semibold text-violet-600">92%</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Communication Style</span>
              <span className="font-semibold text-orange-500">85%</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Work Environment Fit</span>
              <span className="font-semibold text-violet-600">84%</span>
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-6 font-bold text-4xl lg:text-5xl">
            Why Choose Our
            <span className="bg-gradient-to-r from-blue-600 to-pink-500 bg-clip-text text-transparent">
              &nbsp;Culture-Fit MVP?
            </span>
          </h2>
          <p className="mb-8 text-muted-foreground text-xl">
            Take a look at some of our recent projects to see how we've helped businesses like yours succeed online.
          </p>
          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle
                  className="flex-shrink-0 text-violet-600"
                  size={20}
                />
                <span className="text-lg">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MaxWidthWrapper>
  );
};

export default Why;
