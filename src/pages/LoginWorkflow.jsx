import toast from 'react-hot-toast';

const LoginWorkflow = () => {
  const handleLogin = e => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    if (!email) {
      toast.error('Please enter an email address.');
      return;
    }
    toast.success(`Demo mode: signed in as ${email}`);
    e.target.reset();
  };

  return (
    <section className="py-10 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* Left: Context */}
        <div className="space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-medium text-red-300">
            Authentication Workflow
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Sign In
          </h1>

          <p className="text-base text-stone-300 leading-relaxed max-w-lg">
            A clean authentication target for testing credential entry and
            submission workflows with LLM-generated Selenium scripts.
          </p>

          <div
            data-ignore-metadata="true"
            className="surface-card rounded-2xl p-4 space-y-2 max-w-md"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-red-400">
              Exposed DOM Selectors
            </p>
            <div className="flex flex-wrap gap-2 font-mono text-xs text-stone-300">
              <span className="rounded-md bg-stone-900 border border-red-400/20 px-2 py-1">
                #loginEmail
              </span>
              <span className="rounded-md bg-stone-900 border border-red-400/20 px-2 py-1">
                #loginPassword
              </span>
              <span className="rounded-md bg-stone-900 border border-red-400/20 px-2 py-1">
                #loginSubmitButton
              </span>
            </div>
          </div>
        </div>

        {/* Right: Login Card */}
        <div className="surface-card rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/40 w-full max-w-md lg:ml-auto">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label
                htmlFor="loginEmail"
                className="block text-sm font-medium text-stone-200 mb-1.5"
              >
                Email
              </label>
              <input
                id="loginEmail"
                name="email"
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-red-400/20 bg-[#0d0a0b] px-4 py-2.5 text-sm text-stone-100 placeholder-stone-500 focus:border-red-400 focus:outline-none focus:ring-1 focus:ring-red-400 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="loginPassword"
                className="block text-sm font-medium text-stone-200 mb-1.5"
              >
                Password
              </label>
              <input
                id="loginPassword"
                name="password"
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-xl border border-red-400/20 bg-[#0d0a0b] px-4 py-2.5 text-sm text-stone-100 placeholder-stone-500 focus:border-red-400 focus:outline-none focus:ring-1 focus:ring-red-400 transition-colors"
              />
            </div>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => toast('Demo mode: password reset is disabled.')}
                className="text-xs font-medium text-red-400 hover:text-red-300 cursor-pointer transition-colors"
              >
                Forgot password?
              </button>
            </div>

            <button
              id="loginSubmitButton"
              type="submit"
              className="w-full rounded-xl bg-red-400 hover:bg-red-300 px-5 py-3 text-sm font-semibold text-stone-950 shadow-lg shadow-red-400/15 transition-colors cursor-pointer"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default LoginWorkflow;
