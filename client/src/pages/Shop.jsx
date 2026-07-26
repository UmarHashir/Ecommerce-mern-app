import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import ProductGrid from "../components/product/ProductGrid";
import SearchBar from "../components/product/SearchBar";
import ProductFilters from "../components/product/ProductFilters";
import Pagination from "../components/product/Pagination";
import { useSearchParams } from "react-router-dom";
import ErrorState from "../components/common/ErrorState";
import { getCategories } from "../services/categoryService";
const Shop = () => {
  // Filters
  const [searchParams] = useSearchParams();
const [categories, setCategories] = useState([]);
const [keyword, setKeyword] = useState(
  searchParams.get("keyword") || ""
);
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
      minPrice,
      maxPrice,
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
  minPrice,
  maxPrice,
]);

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

<div className="lg:col-span-3 sticky top-24 h-fit">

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