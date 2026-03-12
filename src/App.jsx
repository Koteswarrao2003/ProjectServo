import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import DomainProjectsPage from "./pages/DomainProjectsPage";
import AIChatWidget from "./components/AIChatWidget";

const getHashPath = () => window.location.hash.replace(/^#/, "");

function App() {
  const [hashPath, setHashPath] = useState(getHashPath);

  useEffect(() => {
    const onHashChange = () => setHashPath(getHashPath());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const domainSlug = useMemo(() => {
    if (!hashPath.startsWith("/domain/")) return null;
    return hashPath.replace("/domain/", "").trim();
  }, [hashPath]);

  useEffect(() => {
    if (!domainSlug) return;

    // Ensure every domain page opens from the top.
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [domainSlug]);

  useEffect(() => {
    if (hashPath.startsWith("/domain/")) return;

    const targetId = hashPath.replace(/^\//, "").trim();
    if (!targetId) return;

    const scrollTimer = setTimeout(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);

    return () => clearTimeout(scrollTimer);
  }, [hashPath]);

  if (!domainSlug) {
    return (
      <>
        <Home />
        <AIChatWidget />
      </>
    );
  }

  return (
    <div className="bg-white text-slate-800">
      <Navbar />
      <main>
        <DomainProjectsPage domainSlug={domainSlug} />
      </main>
      <Footer />
      <AIChatWidget />
    </div>
  );
}

export default App;
