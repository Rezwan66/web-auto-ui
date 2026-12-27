import { Link, useLocation } from 'react-router-dom';
import { useBearStore } from '../hooks/Zustand';
import { FaCartShopping, FaRobot } from 'react-icons/fa6';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/form', label: 'Form Fill' },
  { to: '/products', label: 'Products' },
  { to: '/additional-products', label: 'Quick View' },
  { to: '/checkout', label: 'Checkout' },
  { to: '/responsive', label: 'Responsive' },
  { to: '/edge', label: 'Edge Cases' },
];

const NavBar = () => {
  const location = useLocation();
  const productNumber = useBearStore(state => state.products.length);

  const isActive = path =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path);

  const renderNavItems = (mobile = false) =>
    NAV_LINKS.map(({ to, label }) => {
      const active = isActive(to);
      return (
        <li key={to}>
          <Link
            to={to}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
              active
                ? 'bg-red-400/15 text-red-300 border border-red-400/35'
                : 'text-stone-300 hover:text-white hover:bg-red-400/10 border border-transparent'
            } ${mobile ? 'w-full' : ''}`}
          >
            {label}
          </Link>
        </li>
      );
    });

  return (
    <header
      data-ignore-metadata="true"
      className="sticky top-0 z-40 w-full bg-[#0d0a0b]/85 backdrop-blur-md border-b border-red-400/15"
    >
      <div className="navbar max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16">
        {/* Left: Mobile Menu + Brand */}
        <div className="navbar-start gap-2">
          <div className="dropdown">
            <button
              tabIndex={0}
              type="button"
              aria-label="Toggle navigation menu"
              className="btn btn-ghost btn-sm btn-square text-slate-300 lg:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-[#161113] border border-red-400/20 rounded-xl z-50 mt-3 w-56 p-2 shadow-2xl space-y-1"
            >
              {renderNavItems(true)}
            </ul>
          </div>

          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-400 to-rose-500 text-stone-950 shadow-lg shadow-red-400/25 group-hover:scale-105 transition-transform">
              <FaRobot className="w-5 h-5" />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              WebAuto <span className="text-red-400">LLM</span>
            </span>
          </Link>
        </div>

        {/* Center: Desktop Nav Links */}
        <div className="navbar-center hidden lg:flex">
          <ul className="flex items-center gap-1">{renderNavItems(false)}</ul>
        </div>

        {/* Right: Cart & Login */}
        <div className="navbar-end gap-3">
          <Link
            to="/checkout"
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-red-400/20 bg-[#161113]/80 text-stone-200 hover:border-red-400/50 hover:text-white transition-colors"
          >
            <FaCartShopping className="w-4 h-4" />
            {productNumber > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-400 px-1 text-[11px] font-bold text-stone-950 shadow">
                {productNumber}
              </span>
            )}
          </Link>

          <Link
            to="/login"
            data-ignore-metadata="true"
            className="inline-flex h-10 items-center justify-center rounded-xl bg-red-400 px-4 text-sm font-semibold text-stone-950 hover:bg-red-300 transition-colors"
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
