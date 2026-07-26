import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

import {
  FaArrowLeft,
  FaFolderPlus,
  FaPlus,
} from "react-icons/fa";

import AdminLayout from "../../components/admin/AdminLayout";
import CategoryForm from "../../components/admin/CategoryForm";

import { createCategory } from "../../services/categoryService";

const AddCategory = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
  });

  const handleChange = (e) => {
    setFormData({
      name: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await createCategory(formData);

      toast.success("Category created successfully");

      navigate("/admin/categories");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to create category"
      );
    }
  };

  return (
    <AdminLayout>

      {/* Header */}

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5 mb-8">

        <div className="flex items-center gap-4">

          <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-3xl">
            <FaFolderPlus />
          </div>

          <div>

            <h1 className="text-3xl font-bold">
              Create Category
            </h1>

            <p className="text-gray-500 mt-2">
              Add a new category to organize your products.
            </p>

          </div>

        </div>

        <Link
          to="/admin/categories"
          className="flex items-center gap-2 bg-white border shadow-sm px-5 py-3 rounded-xl hover:bg-gray-50 transition"
        >
          <FaArrowLeft />
          Back to Categories
        </Link>

      </div>

      {/* Form Card */}

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

        <div className="border-b px-8 py-6">

          <div className="flex items-center gap-3">

            <FaPlus className="text-indigo-600 text-xl" />

            <div>

              <h2 className="text-xl font-semibold">
                Category Information
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Enter the category name below.
              </p>

            </div>

          </div>

        </div>

        <div className="p-8">

          <CategoryForm
            formData={formData}
            handleChange={handleChange}
            submitHandler={submitHandler}
            buttonText="Create Category"
          />

        </div>

      </div>

    </AdminLayout>
  );
};

export default AddCategory;