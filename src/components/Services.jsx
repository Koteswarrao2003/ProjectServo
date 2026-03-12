import { FaCode, FaRobot, FaChartLine, FaMicrochip, FaProjectDiagram, FaBrain } from "react-icons/fa";
import { imageAssets, serviceList } from "../data/siteContent";

const icons = [FaCode, FaBrain, FaRobot, FaChartLine, FaMicrochip, FaProjectDiagram];
const serviceInsights = [
  { value: "50+", label: "Projects Delivered" },
  { value: "10+", label: "Stacks Supported" },
  { value: "98%", label: "Submission Success" },
  { value: "100%", label: "Viva + Report Support" },
];

function Services() {
  return (
    <section id="services" className="bg-white py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="reveal text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Services</p>
          <h2 className="mt-3 text-3xl font-bold text-accent sm:text-4xl">
            Full Portfolio Development Services
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceList.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <article
                key={item.title}
                data-reveal
                style={{ transitionDelay: `${(idx % 3) * 100}ms` }}
                className="reveal rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                  <Icon size={20} />
                </div>
                <h3 className="text-xl font-semibold text-accent">{item.title}</h3>
                <p className="mt-3 text-slate-600">{item.description}</p>
              </article>
            );
          })}
        </div>

        <div data-reveal className="reveal mt-12 -mx-8 border-y border-slate-200 bg-section py-10 sm:-mx-10 lg:-mx-14">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Service Impact</p>
            <div className="mt-6 grid items-center gap-10 lg:grid-cols-[0.58fr_0.42fr]">
              <div className="grid grid-cols-2 gap-7">
                {serviceInsights.map((item) => (
                  <div key={item.label}>
                    <p className="text-4xl font-extrabold leading-none text-primary sm:text-5xl">{item.value}</p>
                    <p className="mt-3 text-lg font-semibold leading-tight text-accent sm:text-xl">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="relative mx-auto w-full max-w-[520px] lg:pr-6">
                <div className="absolute -right-2 top-4 hidden h-[260px] w-[90%] overflow-hidden rounded-[2.2rem] bg-slate-200 shadow-soft lg:block">
                  <img
                    src={imageAssets.about}
                    alt="Background support layer"
                    className="h-full w-full object-cover opacity-30"
                  />
                </div>
                <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 shadow-soft lg:-translate-x-10">
                  <img
                    src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80"
                    alt="Students collaborating on project planning"
                    className="h-[240px] w-full object-cover sm:h-[280px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
