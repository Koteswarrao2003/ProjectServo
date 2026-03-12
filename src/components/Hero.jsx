import { imageAssets } from "../data/siteContent";

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white pb-20 pt-14">
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -right-20 top-8 h-72 w-72 rounded-full bg-secondary/15 blur-3xl" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <div data-reveal className="reveal space-y-7 lg:pr-6">
          <p className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
            Academic Projects + Portfolio Positioning
          </p>
          <h1 className="text-4xl font-extrabold leading-tight text-accent sm:text-5xl lg:text-6xl">
            Build Project Portfolios That Impress Faculty and Recruiters
          </h1>
          <p className="max-w-2xl text-lg text-slate-600 sm:text-xl">
            We convert your topic into a complete portfolio artifact with
            implementation, report, PPT, architecture diagram, and demo script.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-700"
            >
              See Portfolio Builds
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-secondary px-6 py-3 font-semibold text-secondary transition hover:bg-secondary hover:text-white"
            >
              Start Your Project
            </a>
          </div>
          <div className="grid max-w-lg grid-cols-2 gap-2 text-xs font-semibold sm:grid-cols-4 sm:text-sm">
            <div className="rounded-lg border border-slate-200 bg-section px-2 py-2 text-center text-accent">50+ Projects</div>
            <div className="rounded-lg border border-slate-200 bg-section px-2 py-2 text-center text-accent">10+ Tech Stacks</div>
            <div className="rounded-lg border border-slate-200 bg-section px-2 py-2 text-center text-accent">Any Branch</div>
            <div className="rounded-lg border border-slate-200 bg-section px-2 py-2 text-center text-accent">Viva Support</div>
          </div>
        </div>

        <div
          data-reveal
          className="reveal relative min-h-[420px] sm:min-h-[500px] lg:min-h-[560px]"
          style={{ transitionDelay: "100ms" }}
        >
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 shadow-soft">
            <img
              src={imageAssets.hero}
              alt="Students discussing software portfolio project"
              className="h-[420px] w-full object-cover sm:h-[500px] lg:h-[560px]"
            />
          </div>

          <div className="absolute -bottom-6 left-5 w-[58%] overflow-hidden rounded-2xl border border-white/70 bg-white shadow-soft sm:left-8 sm:w-[52%]">
            <img
              src={imageAssets.heroCard}
              alt="Team collaboration during project review"
              className="h-36 w-full object-cover sm:h-40 lg:h-44"
            />
          </div>

          <div className="absolute -right-1 bottom-8 w-[52%] overflow-hidden rounded-2xl border border-white/70 shadow-soft sm:w-[46%]">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80"
              alt="Students discussing project outcomes"
              className="h-40 w-full object-cover sm:h-44 lg:h-48"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-4">
              <p className="text-2xl font-extrabold text-white">98%</p>
              <p className="mt-1 text-sm font-medium text-white/90">Successful project submissions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
