import { useState } from 'react';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import { useBearStore } from '../hooks/Zustand';
import { Link } from 'react-router-dom';

export default function ShoppingCheckout() {
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);

  const products = useBearStore(state => state.products);
  const removeProduct = useBearStore(state => state.removeProduct);
  const clearProducts = useBearStore(state => state.clearProducts);

  const groupedProducts = Object.values(
    products.reduce((acc, product) => {
      if (acc[product.id]) {
        acc[product.id].quantity += 1;
      } else {
        acc[product.id] = { ...product, quantity: 1 };
      }
      return acc;
    }, {})
  );

  const subtotal = groupedProducts?.reduce(
    (sum, product) =>
      sum + parseFloat(product.price.replace('$', '')) * product.quantity,
    0
  );

  const shipping = products.length ? 5.99 : 0.0;
  const tax = products.length ? 8.54 : 0.0;
  const total = Math.max(0, subtotal + shipping + tax - discount);

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'SAVE10') {
      setDiscount(10);
      toast.success('Coupon SAVE10 applied! (-$10.00)');
    } else {
      setDiscount(0);
      toast.error('Invalid coupon code. Try SAVE10.');
    }
  };

  const handleCheckout = () => {
    if (products.length === 0) {
      toast.error('Your cart is empty.');
      return;
    }

    Swal.fire({
      icon: 'success',
      title: 'Checkout Complete!',
      text: 'Thank you for your purchase.',
      confirmButtonText: 'OK',
      background: '#161113',
      color: '#f8f5f5',
      confirmButtonColor: '#f87171',
    }).then(() => {
      clearProducts();
      setCoupon('');
      setDiscount(0);
    });
  };

  return (
    <section className="py-6 sm:py-10">
      <div className="mb-8 space-y-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-medium text-red-300">
          Checkout Flow
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Checkout
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Product List */}
        <div className="lg:col-span-2 surface-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-stone-100">Your Items</h2>
            {products.length > 0 && (
              <button
                type="button"
                className="text-xs font-semibold text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                onClick={clearProducts}
              >
                Clear All
              </button>
            )}
          </div>

          {products.length === 0 ? (
            <div className="text-center py-14 space-y-4">
              <p className="text-stone-400 text-sm">No products in cart yet.</p>
              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-xl bg-red-400 hover:bg-red-300 px-5 py-2.5 text-sm font-semibold text-stone-950 transition-colors"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-red-400/10">
              {groupedProducts.map(product => (
                <li key={product.id} className="py-5 flex gap-4">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-red-400/15 bg-stone-900">
                    <img
                      src={product.imageSrc}
                      alt={product.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex justify-between gap-2 text-base font-medium text-stone-100">
                        <h3>{product.name}</h3>
                        <p className="text-red-300 shrink-0">{product.price}</p>
                      </div>
                      {product.color && (
                        <p className="mt-1 text-xs text-stone-400">
                          {product.color}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-sm pt-2">
                      <p className="text-stone-400">Qty {product.quantity}</p>
                      <button
                        type="button"
                        className="font-medium text-red-400 hover:text-red-300 cursor-pointer transition-colors"
                        onClick={() => removeProduct(product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Right Column - Order Summary */}
        <div className="surface-card rounded-2xl p-6 h-fit space-y-6">
          <h2 className="text-lg font-semibold text-stone-100">
            Order Summary
          </h2>

          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-stone-400">Subtotal</dt>
              <dd className="font-medium text-stone-100">
                ${subtotal.toFixed(2)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone-400">Shipping</dt>
              <dd className="font-medium text-stone-100">
                ${shipping.toFixed(2)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone-400">Tax</dt>
              <dd className="font-medium text-stone-100">${tax.toFixed(2)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-400">
                <dt>Discount</dt>
                <dd>- ${discount.toFixed(2)}</dd>
              </div>
            )}
            <div className="flex justify-between border-t border-red-400/15 pt-4 text-base font-semibold">
              <dt className="text-stone-100">Total</dt>
              <dd className="text-red-300">${total.toFixed(2)}</dd>
            </div>
          </dl>

          {/* Promo Code */}
          <div className="border-t border-red-400/15 pt-5">
            <label
              htmlFor="enterCouponText"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2"
            >
              Promo Code
            </label>
            <div className="flex gap-2">
              <input
                id="enterCouponText"
                type="text"
                name="enterCouponText"
                value={coupon}
                onChange={e => setCoupon(e.target.value)}
                placeholder="Try SAVE10"
                className="block w-full rounded-xl border border-red-400/20 bg-[#0d0a0b] px-3 py-2 text-sm text-stone-100 placeholder-stone-500 focus:border-red-400 focus:outline-none focus:ring-1 focus:ring-red-400"
              />
              <button
                type="button"
                onClick={applyCoupon}
                id="applyCoupon"
                className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-2 text-sm font-semibold text-red-300 hover:bg-red-400/20 cursor-pointer transition-colors shrink-0"
              >
                Apply
              </button>
            </div>
          </div>

          <button
            type="button"
            id="checkoutAndPay"
            className="w-full rounded-xl bg-red-400 hover:bg-red-300 px-6 py-3 text-sm font-semibold text-stone-950 shadow-lg shadow-red-400/15 cursor-pointer transition-colors"
            onClick={handleCheckout}
          >
            Proceed to Checkout
          </button>

          <div className="text-center text-sm">
            <Link
              to="/products"
              className="font-medium text-red-400 hover:text-red-300 transition-colors"
            >
              Continue Shopping &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
