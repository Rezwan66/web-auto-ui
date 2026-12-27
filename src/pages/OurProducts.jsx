import { useEffect, useState } from 'react';
import OurProductsCard from '../components/OurProductsCard';
import toast from 'react-hot-toast';
import { useBearStore } from '../hooks/Zustand';

const OurProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const addProduct = useBearStore(state => state.addProduct);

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

  const handleAddToCart = product => {
    addProduct(product);
    toast.success(`Added to cart: ${product?.name}`);
  };

  if (loading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center gap-3 text-stone-300">
        <span className="loading loading-spinner loading-lg text-red-400" />
        <p className="text-sm">Loading products...</p>
      </div>
    );
  }

  return (
    <section className="py-6 sm:py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-medium text-red-300">
            Use Case 02 &middot; Product Selection
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Our Products
          </h1>
          <p className="text-sm sm:text-base text-stone-400 max-w-2xl">
            Browse the catalog and add items to your cart. Each button exposes a
            unique slugified ID and <code className="text-red-300">data-product-name</code>{' '}
            attribute for reliable LLM-driven selection.
          </p>
        </div>

        <span className="inline-flex items-center rounded-xl border border-red-400/20 bg-[#161113] px-3.5 py-1.5 text-xs font-semibold text-stone-300 shrink-0 w-fit">
          {products.length} items
        </span>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
        {products.map(product => (
          <OurProductsCard
            key={product.id}
            product={product}
            handleAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </section>
  );
};

export default OurProducts;
