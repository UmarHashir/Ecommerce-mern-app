import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";

import {
  FaArrowLeft,
  FaEdit,
  FaFolderOpen,
} from "react-icons/fa";

import AdminLayout from "../../components/admin/AdminLayout";
import CategoryForm from "../../components/admin/CategoryForm";

import {
  getCategory,
  updateCategory,
} from "../../services/categoryService";

const EditCategory = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
  });

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchCategory();
  }, []);

  const fetchCategory = async () => {
    try {
      const { data } =
        await getCategory(id);

      setFormData({
        name: data.category.name,
      });
    } catch (error) {
      console.error(error);

      toast.error(
        "Failed to load category"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      name: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await updateCategory(
        id,
        formData
      );

      toast.success(
        "Category updated successfully"
      );

      navigate("/admin/categories");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update category"
      );
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-96 text-lg text-gray-500">
          Loading Category...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>

      {/* Header */}

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5 mb-8">

        <div className="flex items-center gap-4">

          <div className="w-16 h-16 rounded-2xl bg-yellow-100 text-yellow-600 flex items-center justify-center text-3xl">
            <FaFolderOpen />
          </div>

          <div>

            <h1 className="text-3xl font-bold">
              Edit Category
            </h1>

            <p className="text-gray-500 mt-2">
              Update your category information.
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

      {/* Form */}

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

        <div className="border-b px-8 py-6">

          <div className="flex items-center gap-3">

            <FaEdit className="text-yellow-600 text-xl" />

            <div>

              <h2 className="text-xl font-semibold">
                Category Information
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Edit the category name and save your changes.
              </p>

            </div>

          </div>

        </div>

        <div className="p-8">

          <CategoryForm
            formData={formData}
            handleChange={handleChange}
            submitHandler={submitHandler}
            buttonText="Update Category"
          />

        </div>

      </div>

    </AdminLayout>
  );
};

export default EditCategory;