import { useEffect, useState } from 'react';
import ProductQuickView from '../components/ProductQuickView';
import { useLocation } from 'react-router-dom';

const AdditionalProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const selectedColor = queryParams.get('color');
  const selectedSize = queryParams.get('size');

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
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-medium text-red-300">
            Quick View Variant Selection
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Additional Products
          </h1>
          <p className="text-sm sm:text-base text-stone-400 max-w-2xl">
            Extended product catalog with interactive quick-view modals for
            testing multi-step variant selection (color &amp; size).
          </p>
        </div>

        {(selectedColor || selectedSize) && (
          <div className="flex flex-wrap gap-2 shrink-0">
            {selectedColor && (
              <span className="rounded-lg border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-medium text-red-200">
                Color: <strong className="text-white">{selectedColor}</strong>
              </span>
            )}
            {selectedSize && (
              <span className="rounded-lg border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-medium text-red-200">
                Size: <strong className="text-white">{selectedSize}</strong>
              </span>
            )}
          </div>
        )}
      </div>

      <div className="surface-card rounded-2xl p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {products.map(product => (
            <ProductQuickView key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdditionalProductsPage;
