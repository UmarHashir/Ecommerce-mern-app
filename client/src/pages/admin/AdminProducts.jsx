import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";

import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaBoxOpen,
} from "react-icons/fa";

import AdminLayout from "../../components/admin/AdminLayout";
import DashboardStatCard from "../../components/admin/DashboardStatCard";
import {
  getAllProductsAdmin,
  deleteProduct,
} from "../../services/productService";

// import Pagination from "../../components/product/Pagination";
const AdminProducts = () => {
  const [products, setProducts] = useState([]);
const [page, setPage] = useState(1);
const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const fetchProducts = async () => {
  try {
    const { data } =
  await getAllProductsAdmin({
    page,
  });

setProducts(data.products);

setTotalPages(data.totalPages);
  } catch (error) {
    console.error(error);
  }
};

  const deleteHandler = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  try {
    await deleteProduct(id);

    toast.success("Product deleted");

    fetchProducts();
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Failed to delete product"
    );
  }
};

const filteredProducts = products.filter((product) =>
  product.name
    .toLowerCase()
    .includes(search.toLowerCase())
);
  return (
    <AdminLayout>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

  <div>

    <h1 className="text-4xl font-extrabold text-gray-900">
      Products
    </h1>

    <p className="text-gray-500 mt-2">
      Manage your store inventory
    </p>

  </div>

  <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3">

    <div className="relative">

      <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
       className="w-full sm:w-80 pl-11 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
      />

    </div>

    <Link
      to="/admin/products/new"
      className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition whitespace-nowrap"
    >
      <FaPlus />

      Add Product
    </Link>

  </div>

</div>

<div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

  <DashboardStatCard
    title="Total Products"
    value={filteredProducts.length}
  />

  <DashboardStatCard
    title="Out of Stock"
    value={
      filteredProducts.filter(
        (product) => product.stock === 0
      ).length
    }
  />

  <DashboardStatCard
    title="Low Stock"
    value={
      filteredProducts.filter(
        (product) =>
          product.stock > 0 &&
          product.stock < 10
      ).length
    }
  />

  <DashboardStatCard
    title="Total Inventory"
    value={filteredProducts.reduce(
      (total, product) =>
        total + product.stock,
      0
    )}
  />

</div>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
  <div className="overflow-x-auto">
        <table className="min-w-[900px] w-full">

          <thead className="bg-gray-50">

<tr>

<th className="px-6 py-4 text-left font-semibold">
Product
</th>

<th className="px-6 py-4 text-left font-semibold">
Price
</th>

<th className="px-6 py-4 text-left font-semibold">
Stock
</th>

<th className="px-6 py-4 text-left font-semibold">
Category
</th>

<th className="px-6 py-4 text-center font-semibold">
Actions
</th>

</tr>

</thead>

          <tbody>
            {filteredProducts.length === 0 ? (

<tr>

<td
colSpan="5"
className="py-20 text-center"
>

<div className="flex flex-col items-center">

<FaBoxOpen className="text-5xl sm:text-6xl text-gray-300 mb-4" />

<h2 className="text-xl sm:text-2xl font-semibold">
No Products Found
</h2>

<p className="text-gray-500 mt-2">
Try another search keyword.
</p>

</div>

</td>

</tr>

)  : (
  filteredProducts.map((product) => (

              <tr
  key={product._id}
  className="border-t hover:bg-gray-50 transition"
>

  <td className="px-6 py-5">

    <div className="flex items-center gap-3 min-w-[220px]">

      <img
        src={product.images[0]?.url}
        alt={product.name}
        className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl object-cover border"
      />

      <div>

        <h3 className="font-semibold text-sm sm:text-base">

          {product.name}

        </h3>

        <p className="text-gray-500 text-sm">

          ID :
          {product._id.slice(-6)}

        </p>

      </div>

    </div>

  </td>

  <td className="px-6 py-5 whitespace-nowrap font-semibold text-green-600">

    ${product.price}

  </td>

  <td className="px-6 py-5 whitespace-nowrap">

    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${
        product.stock === 0
          ? "bg-red-100 text-red-600"
          : product.stock < 10
          ? "bg-yellow-100 text-yellow-700"
          : "bg-green-100 text-green-700"
      }`}
    >
      {product.stock}
    </span>

  </td>

  <td className="px-6 py-5">

    {product.category?.name}

  </td>

  <td className="px-6 py-5">

    <div className="flex flex-col sm:flex-row justify-center gap-2">

      <Link
        to={`/admin/products/${product._id}/edit`}
        className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white transition whitespace-nowrap"
      >
        <FaEdit />

        Edit
      </Link>

      <button
        onClick={() =>
          deleteHandler(product._id)
        }
        className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition whitespace-nowrap"
      >
        <FaTrash />

        Delete
      </button>

    </div>

  </td>

</tr>

            ))
          )}

          </tbody>

        </table>
        </div>
      </div>
      {/* <Pagination
  page={page}
  totalPages={totalPages}
  setPage={setPage}
/> */}
    </AdminLayout>
  );
};

export default AdminProducts;