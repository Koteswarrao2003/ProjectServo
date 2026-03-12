import Projects from "../components/Projects";
import useRevealOnScroll from "../hooks/useRevealOnScroll";

function ProjectsPage() {
  useRevealOnScroll();
  return <Projects />;
}

export default ProjectsPage;
