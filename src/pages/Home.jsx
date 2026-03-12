import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Projects from "../components/Projects";
import Reviews from "../components/Reviews";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import useRevealOnScroll from "../hooks/useRevealOnScroll";

function Home() {
  useRevealOnScroll();

  return (
    <div className="bg-white text-slate-800">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
