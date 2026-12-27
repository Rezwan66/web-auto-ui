import { useState } from 'react';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Radio,
  RadioGroup,
} from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/20/solid';
import { useNavigate } from 'react-router-dom';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

const ProductQuickView = ({ product }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const colors = product.colors || [];
  const sizes = product.sizes || [];
  // Initialize selected color to first available color
  const [selectedColor, setSelectedColor] = useState(
    colors.length > 0 ? colors[0] : null
  );
  // Initialize selected size to first available size
  const [selectedSize, setSelectedSize] = useState(
    sizes.length > 0 ? sizes[0] : null
  );
  // Function to handle "Add to bag" click
  const handleAddToBag = e => {
    e.preventDefault();

    // Create query parameters object
    const params = new URLSearchParams();

    if (selectedColor) {
      params.append('color', selectedColor.id);
    }

    if (selectedSize) {
      params.append('size', selectedSize.name);
    }

    // Update URL with selected options
    navigate(`?${params.toString()}`, { replace: true });

    // Here you would typically add to cart/store state
    console.log('Added to bag:', {
      productId: product.id,
      color: selectedColor?.id,
      size: selectedSize?.name,
    });
    setOpen(false);
  };

  return (
    <div>
      <button
        type="button"
        className="group w-full text-left cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <img
          alt={product.imageAlt}
          src={product.imageSrc}
          className="aspect-square w-full rounded-xl bg-stone-900 border border-red-400/15 object-cover group-hover:border-red-400/40 group-hover:opacity-90 transition-all xl:aspect-7/8"
        />
        <h3 className="mt-3 text-sm font-medium text-stone-200 group-hover:text-white transition-colors line-clamp-2">
          {product.name}
        </h3>
        <p className="mt-1 text-base font-semibold text-red-300">
          {product.price}
        </p>
      </button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        className="relative z-50"
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
        />

        <div className="fixed inset-0 z-50 w-screen overflow-y-auto">
          <div className="flex min-h-full items-stretch justify-center text-center md:items-center md:px-2 lg:px-4">
            <DialogPanel
              transition
              className="flex w-full transform text-left text-base transition data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in md:my-8 md:max-w-2xl md:px-4 data-closed:md:translate-y-0 data-closed:md:scale-95 lg:max-w-4xl"
            >
              <div className="relative flex w-full items-center overflow-hidden rounded-2xl bg-[#161113] border border-red-400/20 px-4 pt-14 pb-8 shadow-2xl sm:px-6 sm:pt-8 md:p-6 lg:p-8">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="absolute top-4 right-4 text-stone-400 hover:text-white cursor-pointer sm:top-6 sm:right-6"
                >
                  <span className="sr-only">Close</span>
                  <XMarkIcon aria-hidden="true" className="size-6" />
                </button>

                <div className="grid w-full grid-cols-1 items-start gap-x-6 gap-y-8 sm:grid-cols-12 lg:gap-x-8">
                  <img
                    alt={product.imageAlt}
                    src={product.imageSrc}
                    className="aspect-2/3 w-full rounded-xl bg-stone-900 object-cover sm:col-span-4 lg:col-span-5"
                  />
                  <div className="sm:col-span-8 lg:col-span-7">
                    <h2 className="text-2xl font-bold text-white sm:pr-12">
                      {product.name}
                    </h2>

                    <section
                      aria-labelledby="information-heading"
                      className="mt-2"
                    >
                      <h3 id="information-heading" className="sr-only">
                        Product information
                      </h3>

                      <p className="text-2xl font-semibold text-red-300">
                        {product.price}
                      </p>

                      {/* Reviews */}
                      <div className="mt-5">
                        <h4 className="sr-only">Reviews</h4>
                        <div className="flex items-center">
                          <div className="flex items-center">
                            {[0, 1, 2, 3, 4].map(rating => (
                              <StarIcon
                                key={rating}
                                aria-hidden="true"
                                className={classNames(
                                  product.rating > rating
                                    ? 'text-red-400'
                                    : 'text-stone-700',
                                  'size-5 shrink-0'
                                )}
                              />
                            ))}
                          </div>
                          <p className="sr-only">
                            {product.rating} out of 5 stars
                          </p>
                          <a
                            href="#"
                            className="ml-3 text-sm font-medium text-red-400 hover:text-red-300"
                          >
                            {product.reviewCount} reviews
                          </a>
                        </div>
                      </div>
                    </section>

                    <section
                      aria-labelledby="options-heading"
                      className="mt-8"
                    >
                      <h3 id="options-heading" className="sr-only">
                        Product options
                      </h3>

                      <form onSubmit={handleAddToBag}>
                        {/* Colors */}
                        {colors.length > 0 && (
                          <fieldset aria-label="Choose a color">
                            <legend className="text-sm font-medium text-stone-200">
                              Color
                            </legend>

                            <div className="mt-3 flex items-center gap-x-3">
                              {colors.map((option, optionIdx) => (
                                <div
                                  key={optionIdx}
                                  className={`flex rounded-full outline -outline-offset-1 ${
                                    selectedColor?.id === option.id
                                      ? 'outline-2 outline-red-400'
                                      : 'outline-stone-600'
                                  }`}
                                >
                                  <button
                                    type="button"
                                    onClick={() => setSelectedColor(option)}
                                    className={classNames(
                                      option.classes,
                                      'size-8 rounded-full forced-color-adjust-none cursor-pointer'
                                    )}
                                    aria-label={option.name}
                                  />
                                </div>
                              ))}
                            </div>
                          </fieldset>
                        )}

                        {/* Sizes */}
                        {sizes.length > 0 && (
                          <fieldset
                            aria-label="Choose a size"
                            className="mt-8"
                          >
                            <div className="flex items-center justify-between">
                              <div className="text-sm font-medium text-stone-200">
                                Size
                              </div>
                              <a
                                href="#"
                                className="text-sm font-medium text-red-400 hover:text-red-300"
                              >
                                Size guide
                              </a>
                            </div>

                            <RadioGroup
                              value={selectedSize}
                              onChange={setSelectedSize}
                              className="mt-3 grid grid-cols-4 gap-3"
                            >
                              {product.sizes.map(size => (
                                <Radio
                                  key={size.name}
                                  value={size}
                                  disabled={!size.inStock}
                                  className={classNames(
                                    size.inStock
                                      ? 'cursor-pointer bg-[#0d0a0b] text-stone-100 border-red-400/20 hover:border-red-400/50'
                                      : 'cursor-not-allowed bg-stone-900/50 text-stone-600 border-stone-800',
                                    'group relative flex items-center justify-center rounded-lg border px-4 py-2.5 text-sm font-medium uppercase focus:outline-hidden data-focus:ring-2 data-focus:ring-red-400 sm:flex-1'
                                  )}
                                >
                                  <span>{size.name}</span>
                                  {size.inStock ? (
                                    <span
                                      aria-hidden="true"
                                      className="pointer-events-none absolute -inset-px rounded-lg border-2 border-transparent group-data-checked:border-red-400"
                                    />
                                  ) : (
                                    <span
                                      aria-hidden="true"
                                      className="pointer-events-none absolute -inset-px rounded-lg border border-stone-800"
                                    >
                                      <svg
                                        stroke="currentColor"
                                        viewBox="0 0 100 100"
                                        preserveAspectRatio="none"
                                        className="absolute inset-0 size-full stroke-2 text-stone-700"
                                      >
                                        <line
                                          x1={0}
                                          x2={100}
                                          y1={100}
                                          y2={0}
                                          vectorEffect="non-scaling-stroke"
                                        />
                                      </svg>
                                    </span>
                                  )}
                                </Radio>
                              ))}
                            </RadioGroup>
                          </fieldset>
                        )}

                        <button
                          type="submit"
                          className="mt-8 flex w-full items-center justify-center rounded-xl bg-red-400 px-8 py-3 text-sm font-semibold text-stone-950 hover:bg-red-300 focus:ring-2 focus:ring-red-400 focus:ring-offset-2 focus:ring-offset-[#161113] focus:outline-hidden cursor-pointer transition-colors"
                        >
                          Add to bag
                        </button>
                      </form>
                    </section>
                  </div>
                </div>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
export default ProductQuickView;
