import Banner from "./components/landing/banner";
import Dummy from "./components/landing/dummy";
import Features from "./components/landing/features";
import Footer from "./components/landing/footer";
import Frammer from "./components/landing/frammer";
import Hero from "./components/landing/hero";
import Navbar from "./components/landing/navbar";
import Services from "./components/landing/what-we-do";
import Why from "./components/landing/why";

const App = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
       {/* <Navbar /> */}
      {/* <Navbar />
      {/* <Frammer />
      <Hero />
      <Services />
      <Features />
      <Why />
      <Banner /> */}
      <Frammer />
      {/* <Dummy /> */}
      {/* <Footer /> */}
    </div>
  );
};

export default App;
