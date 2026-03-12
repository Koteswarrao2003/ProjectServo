import Contact from "../components/Contact";
import useRevealOnScroll from "../hooks/useRevealOnScroll";

function ContactPage() {
  useRevealOnScroll();
  return <Contact />;
}

export default ContactPage;
