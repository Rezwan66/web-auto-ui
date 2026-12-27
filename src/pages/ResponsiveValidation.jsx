import { Link } from 'react-router-dom';

const ResponsiveValidation = () => {
  return (
    <section className="py-16 sm:py-24 flex justify-center">
      <div className="surface-card rounded-2xl p-8 sm:p-12 max-w-xl w-full text-center space-y-5">
        <span className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-400/10 px-3.5 py-1 text-xs font-medium text-red-300">
          Coming Soon &middot; Future Work
        </span>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Responsive Validation
        </h1>

        <p className="text-sm sm:text-base text-stone-400 leading-relaxed">
          Planned extension for evaluating LLM-generated Selenium scripts across
          multiple viewport sizes (mobile, tablet, and desktop breakpoints) to
          detect layout shifts and hidden interactive controls.
        </p>

        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            to="/form"
            className="rounded-xl bg-red-400 hover:bg-red-300 px-5 py-2.5 text-sm font-semibold text-stone-950 transition-colors"
          >
            Try Form Filling
          </Link>
          <Link
            to="/products"
            className="rounded-xl border border-red-400/30 bg-[#0d0a0b] hover:bg-[#1f171a] px-5 py-2.5 text-sm font-semibold text-stone-200 transition-colors"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ResponsiveValidation;
