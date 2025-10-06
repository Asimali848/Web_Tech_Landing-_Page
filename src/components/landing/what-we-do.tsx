import { Code, Laptop, Palette, ShoppingCart, Smartphone } from "lucide-react";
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
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Webflow",
    description:
      "From concept to launch, we create stunning, user-centric websites that elevate your brand and engage your audience.",
    icon: <Code className="h-6 w-6 text-white" />,
    image: "https://53.fs1.hubspotusercontent-na1.net/hubfs/53/website%20designs.png",
  },
  {
    title: "Custom Development",
    description: "From concept to launch, user-centric websites that elevate your brand engage your audience.",
    icon: <Code className="h-6 w-6 text-white" />,
  },
];

const Services = () => {
  return (
    <MaxWidthWrapper className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-10 font-bold text-3xl text-black dark:text-white/60">What We do</h2>
        <div className="grid h-full w-full grid-cols-2 gap-5 md:grid-cols-4">
          <div className="col-span-3 flex w-full flex-col gap-5">
            <div className="grid w-full grid-cols-3 gap-5">
              {services.slice(0, 3).map((service, index) => (
                <div
                  key={index}
                  className="group rounded-2xl bg-white/60 p-4 shadow-sm backdrop-blur transition-all duration-300 hover:shadow-lg dark:bg-white/5"
                >
                  <div className="mb-4">
                    {service.icon ? (
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-pink-400">
                        {service.icon}
                      </span>
                    ) : service.image ? (
                      <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-muted">
                        <img src={service.image} alt={service.title} className="h-10 w-10 object-contain" />
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mb-2 font-semibold text-lg">{service.title}</h3>
                  <p className="text-black text-sm leading-relaxed dark:text-white/60">{service.description}</p>
                </div>
              ))}
            </div>
            <div className="grid w-full grid-cols-3 gap-5">
              <div className="col-span-2 w-full">
                <div className="flex gap-5 rounded-2xl bg-white/60 p-4 shadow-sm backdrop-blur transition-all duration-300 hover:shadow-lg dark:bg-white/5">
                  <div className="w-2/3">
                    <div className="mb-4">
                      {services[3].icon ? (
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-pink-400">
                          {services[3].icon}
                        </span>
                      ) : services[3].image ? (
                        <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-muted">
                          <img src={services[3].image} alt={services[3].title} className="h-10 w-10 object-contain" />
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mb-2 font-semibold text-lg">{services[3].title}</h3>
                    <p className="w-[80%] text-black text-sm leading-relaxed dark:text-white/60">
                      {services[3].description}
                    </p>
                  </div>
                  <img src={services[3].image} alt={services[3].title} className="w-1/3 rounded-2xl" />
                </div>
              </div>
              <div className="w-full">
                <div className="flex gap-5 rounded-2xl bg-white/60 p-4 shadow-sm backdrop-blur transition-all duration-300 hover:shadow-lg dark:bg-white/5">
                  <div className="">
                    <div className="mb-4">
                      {services[5].icon ? (
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-pink-400">
                          {services[5].icon}
                        </span>
                      ) : services[5].image ? (
                        <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-muted">
                          <img src={services[5].image} alt={services[5].title} className="h-10 w-10 object-contain" />
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mb-2 font-semibold text-lg">{services[5].title}</h3>
                    <p className="w-[80%] text-black text-sm leading-relaxed dark:text-white/60">
                      {services[5].description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col gap-5">
            <div className="flex flex-col gap-5.5 rounded-2xl bg-white/60 p-4 shadow-sm backdrop-blur transition-all duration-300 hover:shadow-lg dark:bg-white/5">
              <div className="flex flex-col gap-3">
                <div className="mb-4">
                  {services[4].icon ? (
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-pink-400">
                      {services[4].icon}
                    </span>
                  ) : services[4].image ? (
                    <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-muted">
                      <img src={services[4].image} alt={services[4].title} className="h-10 w-10 object-contain" />
                    </span>
                  ) : null}
                </div>
                <h3 className="mb-2 font-semibold text-lg">{services[4].title}</h3>
                <p className="w-[80%] text-black text-sm leading-relaxed dark:text-white/60">
                  {services[4].description}
                </p>
              </div>
              <img src={services[4].image} alt={services[4].title} className="rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    </MaxWidthWrapper>
  );
};

export default Services;
