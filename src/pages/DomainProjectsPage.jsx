import { FaArrowLeft, FaArrowRight, FaCheckCircle } from "react-icons/fa";
import { domainProjectCatalog } from "../data/siteContent";
import useRevealOnScroll from "../hooks/useRevealOnScroll";

const splitIntoTwoParagraphs = (text) => {
  if (!text) return ["", ""];

  const sentenceParts = text
    .split(". ")
    .map((part) => part.trim())
    .filter(Boolean);

  if (sentenceParts.length >= 2) {
    const midpoint = Math.ceil(sentenceParts.length / 2);
    const first = sentenceParts.slice(0, midpoint).join(". ");
    const second = sentenceParts.slice(midpoint).join(". ");
    return [first.endsWith(".") ? first : `${first}.`, second.endsWith(".") ? second : `${second}.`];
  }

  const commaParts = text
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  if (commaParts.length >= 2) {
    const midpoint = Math.ceil(commaParts.length / 2);
    const first = commaParts.slice(0, midpoint).join(", ");
    const second = commaParts.slice(midpoint).join(", ");
    return [first, second];
  }

  const words = text.split(/\s+/).filter(Boolean);
  const wordMid = Math.ceil(words.length / 2);
  return [words.slice(0, wordMid).join(" "), words.slice(wordMid).join(" ")];
};

function DomainProjectsPage({ domainSlug }) {
  useRevealOnScroll();

  const domain = domainProjectCatalog.find((item) => item.slug === domainSlug);

  if (!domain) {
    return (
      <section className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-accent">Domain Not Found</h1>
          <p className="mt-3 text-slate-600">The selected domain page is not available.</p>
          <a
            href="#projects"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <FaArrowLeft size={12} />
            Back to Projects
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 font-semibold text-primary transition hover:text-blue-700"
        >
          <FaArrowLeft size={12} />
          Back to Domains
        </a>

        <div data-reveal className="reveal mt-6 rounded-2xl bg-gradient-to-r from-primary to-blue-700 p-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">{domain.shortCode}</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{domain.domain} Project Path</h1>
          <p className="mt-4 max-w-3xl text-lg text-white/90">{domain.summary}</p>
        </div>

        <div className="mt-8">
          <div className="space-y-6">
            {domain.projects.map((project, idx) => (
              <article
                key={project.title}
                data-reveal
                style={{ transitionDelay: `${idx * 80}ms` }}
              className="reveal rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
                <div className="grid items-stretch gap-4 lg:grid-cols-2">
                  <div className={`space-y-4 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="rounded-2xl border border-slate-200 bg-section p-3">
                      <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        Project {idx + 1}
                      </div>
                      <h2 className="mt-2 text-[2rem] font-bold leading-tight text-accent">{project.title}</h2>
                      {splitIntoTwoParagraphs(project.details).map((paragraph, paragraphIdx) => (
                        <p key={`details-${paragraphIdx}`} className="mt-1.5 text-base leading-6 text-slate-600">
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Business Problem</p>
                        <p className="mt-1.5 text-sm leading-6 text-slate-700">{project.problem}</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Application</p>
                        <p className="mt-1.5 text-sm leading-6 text-slate-700">{project.application}</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Stack</p>
                        <p className="mt-1.5 text-sm leading-6 text-slate-700">{project.techStack}</p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Outcome</p>
                        <p className="mt-1.5 text-sm leading-6 text-slate-700">{project.outcome}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-base font-medium text-emerald-700">
                      <FaCheckCircle />
                      Suitable for academic submission + interview portfolio showcase
                    </div>

                    <a
                      href="#/contact"
                      className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-base font-semibold text-white transition hover:bg-blue-700"
                    >
                      Request for Similar Projects <FaArrowRight size={12} />
                    </a>
                  </div>

                  <div className={`${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                    <img
                      src={project.image}
                      alt={`${project.title} illustration`}
                      className="h-full min-h-[220px] w-full rounded-xl object-cover"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DomainProjectsPage;
