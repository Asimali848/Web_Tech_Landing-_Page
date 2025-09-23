import { Laptop, Palette, Smartphone, ShoppingCart, Code } from "lucide-react";
import MaxWidthWrapper from "../max-width-wrapper";

const services = [
  {
    title: "Web Design",
    description:
      "From concept to launch, we create stunning, user-centric websites that elevate your brand and engage your audience.",
    icon: <Laptop className="h-6 w-6 text-white" />,
  },
  {
    title: "UI/UX Design",
    description:
      "From concept to launch, we create stunning, user-centric websites that elevate your brand and engage your audience.",
    icon: <Palette className="h-6 w-6 text-white" />,
  },
  {
    title: "Responsive Design",
    description:
      "From concept to launch, we create stunning, user-centric websites that elevate your brand and engage your audience.",
    icon: <Smartphone className="h-6 w-6 text-white" />,
  },
  {
    title: "E-commerce Solutions",
    description:
      "From concept to launch, we create stunning, user-centric websites that elevate your brand and engage your audience.",
    icon: <ShoppingCart className="h-6 w-6 text-white" />,
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Webflow",
    description:
      "From concept to launch, we create stunning, user-centric websites that elevate your brand and engage your audience.",
    icon: <Code className="h-6 w-6 text-white" />,
    image:
      "https://53.fs1.hubspotusercontent-na1.net/hubfs/53/website%20designs.png",
  },
  {
    title: "Custom Development",
    description:
      "From concept to launch, user-centric websites that elevate your brand engage your audience.",
    icon: <Code className="h-6 w-6 text-white" />,
  },
];

const Services = () => {
  return (
    <MaxWidthWrapper className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-black dark:text-white/60">
          What We do
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 h-full w-full">
          <div className="flex flex-col gap-5 w-full col-span-3">
            <div className="grid grid-cols-3 gap-5 w-full ">
              {services.slice(0, 3).map((service, index) => (
                <div
                  key={index}
                  className="group rounded-2xl bg-white/60 backdrop-blur dark:bg-white/5 p-4 shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="mb-4">
                    {service.icon ? (
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-pink-400">
                        {service.icon}
                      </span>
                    ) : service.image ? (
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="h-10 w-10 object-contain"
                        />
                      </span>
                    ) : null}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-black dark:text-white/60 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-5 w-full">
              <div className="col-span-2 w-full">
                <div className="flex rounded-2xl gap-5 bg-white/60 backdrop-blur dark:bg-white/5 p-4 shadow-sm hover:shadow-lg transition-all duration-300">
                  <div className="w-2/3">
                    <div className="mb-4">
                      {services[3].icon ? (
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-pink-400">
                          {services[3].icon}
                        </span>
                      ) : services[3].image ? (
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted overflow-hidden">
                          <img
                            src={services[3].image}
                            alt={services[3].title}
                            className="h-10 w-10 object-contain"
                          />
                        </span>
                      ) : null}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      {services[3].title}
                    </h3>
                    <p className="text-sm text-black dark:text-white/60 leading-relaxed w-[80%]">
                      {services[3].description}
                    </p>
                  </div>
                  <img
                    src={services[3].image}
                    alt={services[3].title}
                    className="w-1/3 rounded-2xl"
                  />
                </div>
              </div>
              <div className="w-full">
                <div className="flex rounded-2xl gap-5 bg-white/60 backdrop-blur dark:bg-white/5 p-4 shadow-sm hover:shadow-lg transition-all duration-300">
                  <div className="">
                    <div className="mb-4">
                      {services[5].icon ? (
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-pink-400">
                          {services[5].icon}
                        </span>
                      ) : services[5].image ? (
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted overflow-hidden">
                          <img
                            src={services[5].image}
                            alt={services[5].title}
                            className="h-10 w-10 object-contain"
                          />
                        </span>
                      ) : null}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      {services[5].title}
                    </h3>
                    <p className="text-sm text-black dark:text-white/60 leading-relaxed w-[80%]">
                      {services[5].description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-5 w-full">
            <div className="flex flex-col rounded-2xl gap-5.5 bg-white/60 backdrop-blur dark:bg-white/5 p-4 shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col gap-3">
                <div className="mb-4">
                  {services[4].icon ? (
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-pink-400">
                      {services[4].icon}
                    </span>
                  ) : services[4].image ? (
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted overflow-hidden">
                      <img
                        src={services[4].image}
                        alt={services[4].title}
                        className="h-10 w-10 object-contain"
                      />
                    </span>
                  ) : null}
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  {services[4].title}
                </h3>
                <p className="text-sm text-black dark:text-white/60 leading-relaxed w-[80%]">
                  {services[4].description}
                </p>
              </div>
              <img
                src={services[4].image}
                alt={services[4].title}
                className="rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </MaxWidthWrapper>
  );
};

export default Services;
