import { submitForm } from '../api';
import toast from 'react-hot-toast';

const FormFilling = () => {
  const handlePostStory = async e => {
    e.preventDefault();
    const myForm = e.target;
    const title = e.target.title.value;
    const details = e.target.details.value;
    const postData = { title, details };

    if (!title.trim() || !details.trim()) {
      toast.error('Please fill in both title and story details.');
      return;
    }

    try {
      const response = await submitForm(postData);
      toast.success(
        `Successfully posted: ${JSON.stringify(response?.received)}`
      );
      myForm.reset();
    } catch {
      // Graceful standalone feedback when backend server is offline (e.g., on Vercel)
      toast.success(`Demo mode: captured "${title}" (backend offline).`);
      myForm.reset();
    }
  };

  return (
    <section className="py-10 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* Left: Context */}
        <div className="space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-medium text-red-300">
            Use Case 01 &middot; Form Filling
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Post a Story
          </h1>

          <p className="text-base text-stone-300 leading-relaxed max-w-lg">
            Share a short story, note, or blog update. This form is designed as
            a controlled evaluation target for LLM-generated Selenium scripts
            using selective DOM metadata.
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
                #title
              </span>
              <span className="rounded-md bg-stone-900 border border-red-400/20 px-2 py-1">
                #details
              </span>
              <span className="rounded-md bg-stone-900 border border-red-400/20 px-2 py-1">
                #postStoryButton
              </span>
            </div>
          </div>
        </div>

        {/* Right: Form Card */}
        <div className="surface-card rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/40 w-full max-w-md lg:ml-auto">
          <form onSubmit={handlePostStory} className="space-y-5">
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-stone-200 mb-1.5"
              >
                Title
              </label>
              <input
                id="title"
                type="text"
                name="title"
                className="w-full rounded-xl border border-red-400/20 bg-[#0d0a0b] px-4 py-2.5 text-sm text-stone-100 placeholder-stone-500 focus:border-red-400 focus:outline-none focus:ring-1 focus:ring-red-400 transition-colors"
                placeholder="Title of your story..."
              />
            </div>

            <div>
              <label
                htmlFor="details"
                className="block text-sm font-medium text-stone-200 mb-1.5"
              >
                Story
              </label>
              <textarea
                id="details"
                name="details"
                rows={5}
                className="w-full rounded-xl border border-red-400/20 bg-[#0d0a0b] px-4 py-2.5 text-sm text-stone-100 placeholder-stone-500 focus:border-red-400 focus:outline-none focus:ring-1 focus:ring-red-400 transition-colors resize-none"
                placeholder="Details of your story..."
              />
            </div>

            <button
              id="postStoryButton"
              type="submit"
              className="w-full rounded-xl bg-red-400 hover:bg-red-300 px-5 py-3 text-sm font-semibold text-stone-950 shadow-lg shadow-red-400/15 transition-colors cursor-pointer"
            >
              Post
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default FormFilling;
