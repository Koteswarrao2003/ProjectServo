import { imageAssets } from "../data/siteContent";

const checklist = [
  "Problem statement and objective framing",
  "Clean, documented source code",
  "Final report + architecture diagrams",
  "Presentation and viva preparation",
];

function About() {
  return (
    <section id="about" className="bg-section py-20">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div data-reveal className="reveal order-2 lg:order-1">
          <div className="relative mx-auto max-w-[660px] pb-2 pl-0 pr-0 pt-0 lg:pb-6 lg:pl-4 lg:pr-8 lg:pt-4">
            <div className="absolute left-0 top-0 hidden h-[360px] w-[84%] overflow-hidden rounded-[2.4rem] bg-slate-200 shadow-soft lg:block">
              <img
                src={imageAssets.about}
                alt="Background layer"
                className="h-full w-full object-cover opacity-22"
              />
              <div className="absolute inset-0 bg-slate-100/50" />
            </div>
            <div className="relative overflow-hidden rounded-[2.2rem] border border-slate-200 bg-white shadow-soft lg:translate-x-8 lg:translate-y-6">
              <img
                src={imageAssets.about}
                alt="Mentor guiding student portfolio strategy"
                className="h-[330px] w-full object-cover sm:h-[380px]"
              />
            </div>
          </div>
        </div>

        <div data-reveal className="reveal order-1 space-y-5 lg:order-2" style={{ transitionDelay: "100ms" }}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">About Us</p>
          <h2 className="text-3xl font-bold text-accent sm:text-4xl">
            We Build End-to-End Student Portfolios, Not Just One-Time Submissions
          </h2>
          <p className="text-lg text-slate-600">
            Each project is treated like a professional portfolio case study so
            students can present confidently in academic reviews and interviews.
          </p>
          <ul className="space-y-3">
            {checklist.map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate-700">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-secondary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
