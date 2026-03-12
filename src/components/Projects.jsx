import { FaExternalLinkAlt } from "react-icons/fa";
import { domainProjectCatalog } from "../data/siteContent";
import deepLearningHomeCardImage from "../assets/images/Deep Learning Home Card Image.webp";
import iotHomeCardImage from "../assets/images/IoT cart image.jpg";
import machineLearningHomeCardImage from "../assets/images/Machine Learning cart image for home page.jpg";
import blockchainHomeCardImage from "../assets/images/Block Chain cart image for home page.jpg";

const domainImages = {
  "full-stack-development":
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80",
  "machine-learning": machineLearningHomeCardImage,
  iot: iotHomeCardImage,
  "deep-learning": deepLearningHomeCardImage,
  "data-science":
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
  blockchain: blockchainHomeCardImage,
};

function Projects() {
  return (
    <section id="projects" className="bg-white py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="reveal mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Projects</p>
            <h2 className="mt-3 text-3xl font-bold text-accent sm:text-4xl">
              Request Projects by Domain
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {domainProjectCatalog.map((item, idx) => (
            <article
              key={item.domain}
              className="flex h-full flex-col overflow-hidden rounded-[1.2rem] border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-soft"
            >
              <img
                src={domainImages[item.slug]}
                alt={`${item.domain} domain`}
                className="h-40 w-full object-cover"
              />

              <div className="flex flex-1 flex-col px-5 pb-5 pt-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">{item.shortCode}</p>
                <h3 className="mt-2 text-3xl font-bold leading-tight text-accent">{item.domain}</h3>
                <p className="mt-3 text-base leading-7 text-slate-600">{item.summary}</p>
                <a
                  href={`#/domain/${item.slug}`}
                  className="mt-auto inline-flex w-full items-center justify-between rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Explore Real-World Projects <FaExternalLinkAlt size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
