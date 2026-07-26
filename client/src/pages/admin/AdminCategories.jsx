import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";

import {
  FaFolderOpen,
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import AdminLayout from "../../components/admin/AdminLayout";
import DashboardStatCard from "../../components/admin/DashboardStatCard";

import {
  getCategories,
  deleteCategory,
} from "../../services/categoryService";

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await getCategories();
      setCategories(data.categories);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load categories");
    }
  };

  const deleteHandler = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {
      await deleteCategory(id);

      toast.success("Category deleted");

      fetchCategories();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Delete failed"
      );
    }
  };

  const filteredCategories =
    categories.filter((category) =>
      category.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <AdminLayout>

      {/* Header */}

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">

        <div>

          <h1 className="text-3xl font-bold">
            Categories
          </h1>

          <p className="text-gray-500 mt-2">
            Organize products by category.
          </p>

        </div>

        <Link
          to="/admin/categories/new"
          className="w-full md:w-auto flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl transition"
        >
          <FaPlus />
          Add Category
        </Link>

      </div>

      {/* Statistics */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        <DashboardStatCard
  title="Total Categories"
  value={filteredCategories.length}
/>

      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl border shadow-sm p-5 mb-8">

        <div className="relative">

          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            placeholder="Search category..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

      </div>

      {/* Table */}

      <>
            <div className="hidden lg:block bg-white rounded-2xl border shadow-sm overflow-x-auto">
        <table className="w-full">

          <thead className="bg-gray-50">

            <tr>

              <th className="px-6 py-4 text-left font-semibold">
                Category
              </th>

              <th className="px-6 py-4 text-left font-semibold">
                Slug
              </th>

              <th className="px-6 py-4 text-left font-semibold">
                Created
              </th>

              <th className="px-6 py-4 text-center font-semibold">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredCategories.length === 0 ? (

              <tr>

                <td
                  colSpan={4}
                  className="py-16 text-center"
                >

                  <FaFolderOpen className="text-5xl text-gray-300 mx-auto mb-4" />

                  <h3 className="text-xl font-semibold">
                    No Categories Found
                  </h3>

                  <p className="text-gray-500 mt-2">
                    Create your first category.
                  </p>

                </td>

              </tr>

            ) : (

              filteredCategories.map(
                (category) => (

                  <tr
                    key={category._id}
                    className="border-t hover:bg-gray-50 transition"
                  >

                    <td className="px-6 py-5 font-medium">
                      {category.name}
                    </td>

                    <td className="px-6 py-5 text-gray-500">
                      {category.slug}
                    </td>

                    <td className="px-6 py-5 text-gray-500">
                      {new Date(
                        category.createdAt
                      ).toLocaleDateString()}
                    </td>

                    <td className="px-6 py-5">

                      <div className="flex justify-center gap-3">

                        <Link
                          to={`/admin/categories/${category._id}/edit`}
                          className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
                        >
                          <FaEdit />
                          Edit
                        </Link>

                        <button
                          onClick={() =>
                            deleteHandler(
                              category._id
                            )
                          }
                          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                        >
                          <FaTrash />
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                )
              )

            )}

          </tbody>

        </table>
        
</div>

<div className="lg:hidden space-y-4">

  {filteredCategories.length === 0 ? (

    <div className="bg-white rounded-2xl border shadow-sm p-10 text-center">

      <FaFolderOpen className="text-5xl text-gray-300 mx-auto mb-4" />

      <h3 className="text-xl font-semibold">
        No Categories Found
      </h3>

      <p className="text-gray-500 mt-2">
        Create your first category.
      </p>

    </div>

  ) : (

    filteredCategories.map((category) => (

      <div
        key={category._id}
        className="bg-white rounded-2xl border shadow-sm p-5"
      >

        <div className="space-y-3">

          <div>

            <p className="text-xs text-gray-400">
              Category
            </p>

            <h3 className="font-bold text-lg">
              {category.name}
            </h3>

          </div>

          <div>

            <p className="text-xs text-gray-400">
              Slug
            </p>

            <p>{category.slug}</p>

          </div>

          <div>

            <p className="text-xs text-gray-400">
              Created
            </p>

            <p>
              {new Date(
                category.createdAt
              ).toLocaleDateString()}
            </p>

          </div>

          <div className="flex gap-3 pt-2">

            <Link
              to={`/admin/categories/${category._id}/edit`}
              className="flex-1 flex justify-center items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg"
            >
              <FaEdit />
              Edit
            </Link>

            <button
              onClick={() =>
                deleteHandler(category._id)
              }
              className="flex-1 flex justify-center items-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg"
            >
              <FaTrash />
              Delete
            </button>

          </div>

        </div>

      </div>

    ))

  )}

</div>
      </>

    </AdminLayout>
  );
};

export default AdminCategories;