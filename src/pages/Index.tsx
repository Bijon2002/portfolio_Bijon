import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import ESDPortfolio from "@/components/ESDPortfolio";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import References from "@/components/References";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <ESDPortfolio />
      <Education />
      <Contact />
      <References />
      <Footer />
    </div>
  );
};

export default Index;
