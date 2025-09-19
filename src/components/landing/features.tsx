import { features } from "@/lib/constants";
import MaxWidthWrapper from "../max-width-wrapper";

const Features = () => {
  return (
    <MaxWidthWrapper id="features" className="flex flex-col px-6 py-16 lg:px-8">
      <div className="mb-16 text-center">
        <h2 className="mb-4 font-bold text-4xl lg:text-5xl">Powerful Features</h2>
        <p className="mx-auto max-w-2xl text-muted-foreground text-xl">
          Our MVP delivers comprehensive culture-fit evaluation through cutting-edge AI technology
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="rounded-xl border bg-card/50 p-6 backdrop-blur-sm transition-all hover:scale-105 hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-orange-400">
                <Icon className="text-white" size={24} />
              </div>
              <h3 className="mb-2 font-semibold text-xl">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </MaxWidthWrapper>
  );
};

export default Features;
