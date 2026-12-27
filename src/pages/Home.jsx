import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DoesNotExist from './DoesNotExist'; // Deliberate broken import to test CI failure
import toast from 'react-hot-toast';
import { useBearStore } from '../hooks/Zustand';
import OurProductsCard from '../components/OurProductsCard';
import Marquee from 'react-fast-marquee';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const addProduct = useBearStore(state => state.addProduct);

  const handleAddToCart = product => {
    addProduct(product);
    toast.success(`Added to cart: ${product?.name}`);
  };

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await fetch('/products.json');
        const res = await data.json();
        setProducts(res);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero section */}
      <section className="relative overflow-hidden border-b border-red-400/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-400/10 px-3.5 py-1 text-xs font-medium tracking-wide text-red-300">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              Master&apos;s Thesis Prototype &middot; CodeQwen &amp; Codestral
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Context-Aware Web Automation with{' '}
              <span className="bg-gradient-to-r from-red-400 via-rose-400 to-red-300 bg-clip-text text-transparent">
                Local LLMs
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl">
              Generate executable Selenium scripts directly from natural
              language instructions. By injecting selective DOM metadata-IDs,
              classes, labels, and attributes into the prompt, even lightweight
              local LLMs achieve over 90% automation accuracy.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/form"
                className="inline-flex items-center justify-center rounded-xl bg-red-400 px-6 py-3 text-sm font-semibold text-stone-950 shadow-lg shadow-red-400/20 hover:bg-red-300 transition-colors"
              >
                Try Form Filling
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-xl border border-red-400/30 bg-[#161113]/80 px-6 py-3 text-sm font-semibold text-stone-100 hover:border-red-400/60 hover:bg-[#1f171a] transition-colors"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Thesis Highlights & Metrics */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              value: '>90%',
              label: 'Success Rate',
              sub: 'With metadata injection',
            },
            {
              value: '2',
              label: 'Local LLMs',
              sub: 'CodeQwen & Codestral',
            },
            {
              value: '2',
              label: 'Core Use Cases',
              sub: 'Form filling & product selection',
            },
            {
              value: 'DSR',
              label: 'Methodology',
              sub: 'Design Science Research',
            },
          ].map(stat => (
            <div
              key={stat.label}
              className="surface-card rounded-2xl p-5 hover:border-red-400/35 transition-colors"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-red-400 tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-stone-100">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-stone-400">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            How It Works
          </h2>
          <p className="mt-2 text-sm sm:text-base text-stone-400 max-w-2xl">
            A lightweight pipeline that injects only relevant DOM context into
            local LLMs for reliable Selenium script generation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              step: '01',
              title: 'Natural Language Prompt',
              desc: 'Describe a task such as filling a form or adding a specific product to the cart.',
            },
            {
              step: '02',
              title: 'Selective DOM Metadata',
              desc: 'Extract IDs, names, labels, and button selectors while ignoring navigation chrome.',
            },
            {
              step: '03',
              title: 'Local LLM Generation',
              desc: 'Feed prompt + metadata into CodeQwen or Codestral to synthesize executable code.',
            },
            {
              step: '04',
              title: 'Selenium Execution',
              desc: 'Review the generated script and run automated browser interactions with fewer retries.',
            },
          ].map(item => (
            <div
              key={item.step}
              className="surface-card rounded-2xl p-5 flex flex-col gap-2 hover:border-red-400/35 transition-colors"
            >
              <span className="text-xs font-mono font-semibold text-red-400 tracking-wider">
                STEP {item.step}
              </span>
              <h3 className="text-base font-semibold text-stone-100">
                {item.title}
              </h3>
              <p className="text-sm text-stone-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Featured Products
            </h2>
            <p className="mt-1 text-sm text-stone-400">
              Sample e-commerce catalog used for product selection evaluation.
            </p>
          </div>
          <Link
            to="/products"
            className="text-sm font-semibold text-red-400 hover:text-red-300 transition-colors shrink-0"
          >
            View all &rarr;
          </Link>
        </div>

        <div className="rounded-2xl overflow-hidden">
          <Marquee pauseOnHover autoFill>
            {products &&
              products.map(p => (
                <div
                  key={p.id}
                  className="flex justify-between mx-2.5 my-2 items-center"
                >
                  <OurProductsCard
                    product={p}
                    handleAddToCart={handleAddToCart}
                  />
                </div>
              ))}
          </Marquee>
        </div>
      </section>
    </div>
  );
};
export default Home;
