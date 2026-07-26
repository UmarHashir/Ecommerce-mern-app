import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
  Link,
} from "react-router-dom";
import { toast } from "react-hot-toast";

import {
  FaArrowLeft,
  FaUser,
  FaEnvelope,
  FaUserShield,
  FaSave,
} from "react-icons/fa";

import AdminLayout from "../../components/admin/AdminLayout";

import {
  getUser,
  updateUser,
} from "../../services/userService";

const EditUser = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(true);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      role: "user",
    });

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      setLoading(true);

      const { data } = await getUser(id);

      setFormData({
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
      });
    } catch (error) {
      toast.error("Failed to load user");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await updateUser(id, formData);

      toast.success(
        "User updated successfully"
      );

      navigate("/admin/users");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update user"
      );
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex justify-center items-center h-[60vh]">
          <div className="h-12 w-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

        <div>

          <h1 className="text-3xl font-bold text-gray-900">
            Edit User
          </h1>

          <p className="text-gray-500 mt-2">
            Update user information and
            permissions.
          </p>

        </div>

        <Link
          to="/admin/users"
          className="inline-flex items-center gap-2 px-5 py-3 bg-white border rounded-xl shadow-sm hover:bg-gray-50 transition"
        >
          <FaArrowLeft />
          Back
        </Link>

      </div>

      {/* Form */}

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">

        <div className="border-b px-8 py-6">

          <h2 className="text-xl font-semibold">
            User Information
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Modify account details below.
          </p>

        </div>

        <form
          onSubmit={submitHandler}
          className="p-8 space-y-6"
        >

          {/* Name */}

          <div>

            <label className="block text-sm font-semibold mb-2">
              Full Name
            </label>

            <div className="relative">

              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter full name"
              />

            </div>

          </div>

          {/* Email */}

          <div>

            <label className="block text-sm font-semibold mb-2">
              Email Address
            </label>

            <div className="relative">

              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter email"
              />

            </div>

          </div>

          {/* Role */}

          <div>

            <label className="block text-sm font-semibold mb-2">
              User Role
            </label>

            <div className="relative">

              <FaUserShield className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full border rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="user">
                  User
                </option>

                <option value="admin">
                  Admin
                </option>
              </select>

            </div>

            <p className="text-sm text-gray-500 mt-2">
              Admin users have full access
              to the dashboard and system.
            </p>

          </div>

          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-4 pt-3">

            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-3 rounded-xl font-semibold"
            >
              <FaSave />
              Update User
            </button>

            <button
              type="button"
              onClick={() =>
                navigate("/admin/users")
              }
              className="px-8 py-3 rounded-xl border hover:bg-gray-100 transition"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </AdminLayout>
  );
};

export default EditUser;