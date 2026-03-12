import About from "../components/About";
import useRevealOnScroll from "../hooks/useRevealOnScroll";

function AboutPage() {
  useRevealOnScroll();
  return <About />;
}

export default AboutPage;
