import { Link } from "react-router-dom";
import WishlistButton from "./WishlistButton";
import { formatPrice } from "../../utils/formatPrice";

const ProductCard = ({ product }) => {
  const displayPrice =
    product.discountPrice > 0
      ? product.discountPrice
      : product.price;

  const discount =
    product.discountPrice > 0
      ? Math.round(
          ((product.price - product.discountPrice) /
            product.price) *
            100
        )
      : 0;

  return (
    <Link to={`/product/${product._id}`}>
      <div className="group relative overflow-hidden bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <WishlistButton productId={product._id} />

        {/* Product Image */}
        <div className="h-72 flex items-center justify-center bg-white overflow-hidden rounded-t-3xl">
  <img
    src={product.images[0]?.url}
    alt={product.name}
    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
  />
</div>

        {/* Product Details */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2 min-h-[56px]">
            {product.name}
          </h3>

          <p className="text-sm uppercase tracking-wide text-gray-400 mt-1">
            {product.brand}
          </p>

          {/* Price */}
          <div className="mt-3 flex items-center gap-2">
            <span className="text-2xl font-extrabold text-blue-600">
              {formatPrice(displayPrice)}
            </span>

            {product.discountPrice > 0 && (
              <>
                <span className="line-through text-gray-400">
                  {formatPrice(product.price)}
                </span>

                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          {/* Rating */}
          <div className="mt-2 text-sm">
            {product.numReviews > 0 ? (
              <span className="text-yellow-500">
                {"★".repeat(Math.round(product.rating))}
                <span className="text-gray-400">
                  {"★".repeat(5 - Math.round(product.rating))}
                </span>{" "}
                <span className="text-gray-500">
                  ({product.numReviews})
                </span>
              </span>
            ) : (
              <span className="text-gray-400">No reviews yet</span>
            )}
          </div>

          {/* Stock Status */}
          <div className="mt-4">
            {product.stock > 0 ? (
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                In Stock
              </span>
            ) : (
              <span className="bg-red-100 text-red-600 text-xs font-semibold px-3 py-1 rounded-full">
                Out of Stock
              </span>
            )}
          </div>

          {/* Add to Cart */}
          <button className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition">
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;