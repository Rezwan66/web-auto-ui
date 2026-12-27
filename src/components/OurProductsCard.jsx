import { useLocation } from 'react-router-dom';

const OurProductsCard = ({ product, handleAddToCart }) => {
  //   console.log(Object.keys(product));
  const {
    id,
    name,
    href,
    price,
    imageSrc,
    imageAlt,
    rating,
    reviewCount,
    colors,
    sizes,
  } = product || {};
  const location = useLocation();
  console.log(location);

  // Helper to slugify product names
  const slugify = str =>
    str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumerics with hyphens
      .replace(/(^-|-$)/g, ''); // Remove leading/trailing hyphens

  return (
    <div className="card bg-[#161113] border border-red-400/15 hover:border-red-400/40 shadow-lg hover:shadow-red-400/10 h-[440px] w-[280px] flex flex-col overflow-hidden group transition-all duration-200">
      <figure className="h-56 w-full shrink-0 overflow-hidden bg-stone-900">
        <img
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          src={imageSrc}
          alt={imageAlt}
        />
      </figure>
      <div className="card-body p-5 flex flex-col flex-1">
        <h2 className="card-title text-base font-semibold text-stone-100 leading-snug line-clamp-2 min-h-[2.75rem]">
          {name}
        </h2>
        <div className="mt-1 space-y-1 text-sm">
          <p className="font-semibold text-red-300">{price}</p>
          <p className="text-stone-400">
            Rating: <span className="text-stone-200">{rating}</span>{' '}
            <span className="underline text-xs text-red-400/90">
              ({reviewCount})
            </span>
          </p>
        </div>
        <div className="card-actions justify-end mt-auto pt-3">
          {handleAddToCart && (
            <button
              id={`product-${slugify(name)}-${id}-btn`}
              data-product-name={name}
              onClick={() => handleAddToCart(product)}
              className="btn btn-sm bg-red-400 hover:bg-red-300 border-none text-stone-950 font-semibold w-full"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
export default OurProductsCard;
