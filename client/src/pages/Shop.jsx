import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import ProductGrid from "../components/product/ProductGrid";
import SearchBar from "../components/product/SearchBar";
import ProductFilters from "../components/product/ProductFilters";
import Pagination from "../components/product/Pagination";
import { useSearchParams } from "react-router-dom";
import ErrorState from "../components/common/ErrorState";
import { getCategories } from "../services/categoryService";
import { FaFilter, FaTimes } from "react-icons/fa";
const Shop = () => {
  // Filters
  const [searchParams] = useSearchParams();
const [categories, setCategories] = useState([]);
const [keyword, setKeyword] = useState(
  searchParams.get("keyword") || ""
);
const [showFilters, setShowFilters] =
  useState(false);
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("newest");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // Products
  const [products, setProducts] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);

const [resultPerPage, setResultPerPage] =
  useState(12);

const [totalProducts, setTotalProducts] =
  useState(0);

  // Loading
  const [loading, setLoading] = useState(true);

  // Error
  const [error, setError] = useState("");

  const [debouncedKeyword, setDebouncedKeyword] =
  useState("");
  const [appliedMinPrice, setAppliedMinPrice] = useState("");
const [appliedMaxPrice, setAppliedMaxPrice] = useState("");

  useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedKeyword(keyword);
    setPage(1);
  }, 500);

  return () => clearTimeout(timer);
}, [keyword]);

useEffect(() => {
  fetchCategories();
}, []);

const fetchCategories = async () => {
  try {
    const { data } = await getCategories();

    setCategories(data.categories);
  } catch (error) {
    console.error(error);
  }
};

useEffect(() => {
  setKeyword(
    searchParams.get("keyword") || ""
  );

  setPage(1);
}, [searchParams]);
  // Fetch products
 const fetchProducts = async () => {
  try {
    if (products.length === 0) {
  setLoading(true);
}
    setError("");

    const data = await getProducts({
      keyword: debouncedKeyword,
      category,
      brand,
      page,
      sort,
      minPrice: appliedMinPrice,
      maxPrice: appliedMaxPrice,
    });


    setProducts(data.products);

    setCurrentPage(data.currentPage);
    setResultPerPage(data.resultPerPage);
    setTotalProducts(data.totalProducts);

  } catch (err) {
    console.error(err);
    setError("Failed to load products.");
  } finally {
    setLoading(false);
  }
};
  // Load products when page opens or filters change
 useEffect(() => {
  fetchProducts();
}, [
  debouncedKeyword,
  category,
  brand,
  page,
  sort,
  appliedMinPrice,
  appliedMaxPrice,
]);

const applyFilters = () => {
  setAppliedMinPrice(minPrice);
  setAppliedMaxPrice(maxPrice);
  setPage(1);
};
const resetFilters = () => {
  setCategory("");
  setBrand("");
  setMinPrice("");
  setMaxPrice("");

  setAppliedMinPrice("");
  setAppliedMaxPrice("");

  setPage(1);
};
  return (

<div className="max-w-7xl mx-auto px-6 py-10">

<div className="mb-10">

  <h1 className="text-4xl font-extrabold">
    Shop
  </h1>

  <p className="text-gray-500 mt-2">
    Discover premium products selected just for you.
  </p>

</div>


<div className="grid lg:grid-cols-12 gap-8">

<div className="hidden lg:block lg:col-span-3 sticky top-24 h-fit">

<ProductFilters

category={category}
setCategory={setCategory}

brand={brand}
setBrand={setBrand}

minPrice={minPrice}
setMinPrice={setMinPrice}

maxPrice={maxPrice}
setMaxPrice={setMaxPrice}

setPage={setPage}

categories={categories}
/>

</div>

<div className="lg:col-span-9">


{error && (

  <ErrorState

    title="Oops!"

    message={error}

    buttonText="Retry"

    onRetry={fetchProducts}

  />

)}

{!loading && !error && (


<>
  <div className="flex flex-col lg:flex-row lg:items-center gap-5 mb-8">

<div className="lg:hidden">

  <button
    onClick={() =>
      setShowFilters(true)
    }
    className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl"
  >
    <FaFilter />
    Filters
  </button>

</div>

  {/* Products */}
  <div className="shrink-0">
    <h2 className="text-2xl font-bold">
      Products
    </h2>

    <p className="text-gray-500 text-sm mt-1">
      {totalProducts} Products Found
    </p>
  </div>

  {/* Search Bar */}
  <div className="flex-1">
    <SearchBar
      keyword={keyword}
      setKeyword={setKeyword}
      setPage={setPage}
    />
  </div>

  {/* Sort */}
  <div className="shrink-0">
    <select
      value={sort}
      onChange={(e) => {
        setSort(e.target.value);
        setPage(1);
      }}
      className="w-full lg:w-52 border rounded-xl px-5 py-3 bg-white shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
    >
      <option value="newest">Newest</option>
      <option value="priceLow">Price: Low → High</option>
      <option value="priceHigh">Price: High → Low</option>
      <option value="name">Name A-Z</option>
    </select>
  </div>

</div>

{showFilters && (
  <>

    {/* Overlay */}

    <div
      className="fixed inset-0 bg-black/40 z-40"
      onClick={() =>
        setShowFilters(false)
      }
    />

    {/* Sidebar */}

    <div className="fixed top-0 left-0 h-full w-80 max-w-[90%] bg-white shadow-2xl z-50 overflow-y-auto">

      <div className="flex justify-between items-center p-5 border-b">

        <h2 className="text-xl font-bold">
          Filters
        </h2>

        <button
          onClick={() =>
            setShowFilters(false)
          }
        >
          <FaTimes className="text-2xl" />
        </button>

      </div>

      <div className="p-5">

        <ProductFilters
          category={category}
          setCategory={setCategory}

          brand={brand}
          setBrand={setBrand}

          minPrice={minPrice}
          setMinPrice={setMinPrice}

          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}

          setPage={setPage}

          categories={categories}
          applyFilters={applyFilters}
  resetFilters={resetFilters}
        />

        <button
          onClick={() => {
            applyFilters();
            setShowFilters(false);
            
          }}
          className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl"
        >
          Apply Filters
        </button>

        <button
  onClick={resetFilters}
  className="w-full mt-3 border border-gray-300 py-3 rounded-xl"
>
  Reset Filters
</button>

      </div>

    </div>

  </>
)}

  <ProductGrid
    products={products}
    loading={loading}
  />

  <Pagination
    currentPage={currentPage}
    totalProducts={totalProducts}
    resultPerPage={resultPerPage}
    setPage={setPage}
  />
</>

)}

</div>

</div>

</div>

);
};

export default Shop;