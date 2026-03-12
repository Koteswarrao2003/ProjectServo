import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import { testimonials } from "../data/siteContent";

function Reviews() {
  const renderStars = (rating, name) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    return (
      <>
        {Array.from({ length: fullStars }).map((_, i) => (
          <FaStar key={`${name}-full-${i}`} size={14} />
        ))}
        {hasHalf && <FaStarHalfAlt key={`${name}-half`} size={14} />}
      </>
    );
  };

  return (
    <section id="reviews" className="bg-white py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="reveal text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Reviews</p>
          <h2 className="mt-3 text-3xl font-bold text-accent sm:text-4xl">
            Feedback from Students
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, idx) => (
            <article
              key={item.name}
              data-reveal
              style={{ transitionDelay: `${(idx % 3) * 100}ms` }}
              className="reveal flex h-full flex-col rounded-2xl border border-slate-200 bg-section p-6 shadow-sm"
            >
              <div className="flex gap-1 text-amber-400">
                {renderStars(item.rating, item.name)}
                <span className="ml-2 text-xs font-semibold text-slate-500">{item.rating.toFixed(1)}</span>
              </div>
              <p className="mt-4 flex-1 text-slate-700">{item.text}</p>
              <div className="mt-6 flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-11 w-11 rounded-full border border-slate-200 object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold text-accent">{item.name}</h3>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
