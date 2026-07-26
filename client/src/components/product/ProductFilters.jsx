import { FaFilter, FaTimesCircle } from "react-icons/fa";

const ProductFilters = ({
  category,
  setCategory,
  brand,
  setBrand,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  setPage,
  categories = [],
  applyFilters,
  resetFilters,
}) => {
  const activeFilters = [
    category,
    brand,
    minPrice,
    maxPrice,
  ].filter(Boolean).length;

  const clearFilters = () => {
    setCategory("");
    setBrand("");
    setMinPrice("");
    setMaxPrice("");
    setPage(1);
  };

  const inputStyle =
    "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-lg p-6">

      {/* Header */}

      <div className="flex items-center justify-between mb-7">

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-lg">
            <FaFilter />
          </div>

          <div>

            <h2 className="text-2xl font-bold">
              Filters
            </h2>

            <p className="text-sm text-gray-500">
              Refine your shopping experience
            </p>

          </div>

        </div>

      </div>

      {/* Active Filters */}

      {activeFilters > 0 && (
        <div className="mb-6 flex items-center justify-between rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3">

          <span className="text-sm font-medium text-blue-700">
            {activeFilters} Filter
            {activeFilters > 1 ? "s" : ""} Applied
          </span>

          <button
            onClick={clearFilters}
            className="text-red-600 hover:text-red-700 transition"
          >
            <FaTimesCircle size={20} />
          </button>

        </div>
      )}

      {/* Category */}

      <div className="mb-6">

        <label className="block mb-2 text-sm font-semibold text-gray-700">
          Category
        </label>

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className={inputStyle}
        >
          <option value="">
            All Categories
          </option>

          {categories.length > 0 ? (
            categories.map((cat) => (
              <option
                key={cat._id}
                value={cat._id}
              >
                {cat.name}
              </option>
            ))
          ) : (
            <option disabled>
              No Categories
            </option>
          )}

        </select>

      </div>

      {/* Brand */}

      <div className="mb-6">

        <label className="block mb-2 text-sm font-semibold text-gray-700">
          Brand
        </label>

        <select
          value={brand}
          onChange={(e) => {
            setBrand(e.target.value);
            setPage(1);
          }}
          className={inputStyle}
        >
          <option value="">
            All Brands
          </option>

          <option value="Apple">
            Apple
          </option>

          <option value="Samsung">
            Samsung
          </option>

          <option value="Nike">
            Nike
          </option>

          <option value="Adidas">
            Adidas
          </option>

        </select>

      </div>

      {/* Price Range */}

      <div className="mb-6">

        <label className="block mb-3 text-sm font-semibold text-gray-700">
          Price Range
        </label>

        <div className="space-y-3">

          <input
            type="number"
            placeholder="Minimum Price"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              setPage(1);
            }}
            className={inputStyle}
          />

          <input
            type="number"
            placeholder="Maximum Price"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setPage(1);
            }}
            className={inputStyle}
          />

        </div>

      </div>

      {/* Clear */}

      <button
        onClick={clearFilters}
        disabled={activeFilters === 0}
        className={`w-full rounded-xl py-3 font-semibold transition-all duration-300 ${
          activeFilters
            ? "bg-red-600 text-white hover:bg-red-700 hover:shadow-lg"
            : "bg-gray-200 text-gray-500 cursor-not-allowed"
        }`}
      >
        Clear Filters
      </button>

    </div>
  );
};

export default ProductFilters;