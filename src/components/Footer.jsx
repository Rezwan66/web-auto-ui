import { Link } from 'react-router-dom';
import { FaRobot } from 'react-icons/fa6';

const TECH_BADGES = ['React', 'Vite', 'Selenium', 'CodeQwen', 'Codestral'];

const Footer = () => {
  return (
    <footer
      data-ignore-metadata="true"
      className="mt-auto border-t border-red-400/15 bg-[#0d0a0b]/90"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Brand & Thesis Summary */}
          <div className="space-y-2 max-w-md">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-red-400 to-rose-500 text-stone-950">
                <FaRobot className="w-4 h-4" />
              </span>
              <span className="text-base font-bold text-white tracking-tight">
                WebAuto <span className="text-red-400">LLM</span>
              </span>
            </Link>
            <p className="text-sm text-stone-400 leading-relaxed">
              Master&apos;s thesis prototype evaluating LLM-generated Selenium
              automation scripts with selective DOM metadata injection.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-400">
            <Link to="/" className="hover:text-red-300 transition-colors">
              Home
            </Link>
            <Link to="/form" className="hover:text-red-300 transition-colors">
              Form Fill
            </Link>
            <Link
              to="/products"
              className="hover:text-red-300 transition-colors"
            >
              Products
            </Link>
            <Link
              to="/checkout"
              className="hover:text-red-300 transition-colors"
            >
              Checkout
            </Link>
            <Link
              to="/responsive"
              className="hover:text-red-300 transition-colors"
            >
              Responsive
            </Link>
            <Link to="/edge" className="hover:text-red-300 transition-colors">
              Edge Cases
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-red-400/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {TECH_BADGES.map(tech => (
              <span
                key={tech}
                className="rounded-full border border-red-400/20 bg-red-400/5 px-2.5 py-0.5 text-xs font-medium text-red-300/90"
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="text-xs text-stone-500">
            &copy; {new Date().getFullYear()} WebAuto LLM &middot; Design Science
            Research Prototype
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
