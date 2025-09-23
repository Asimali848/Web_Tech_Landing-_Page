import Banner from "./components/landing/banner";
import Features from "./components/landing/features";
import Footer from "./components/landing/footer";
import Hero from "./components/landing/hero";
import Navbar from "./components/landing/navbar";
import Services from "./components/landing/what-we-do";
import Why from "./components/landing/why";

const App = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <Navbar />
      <Hero />
      <Services />
      <Features />
      <Why />
      <Banner />
      <Footer />
    </div>
  );
};

export default App;
