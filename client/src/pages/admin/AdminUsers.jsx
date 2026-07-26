import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  FaUsers,
  FaSearch,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import AdminLayout from "../../components/admin/AdminLayout";

import {
  getUsers,
  deleteUser,
} from "../../services/userService";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  const [keyword, setKeyword] =
    useState("");

  const [page, setPage] = useState(1);

  const [totalUsers, setTotalUsers] =
    useState(0);

  const resultPerPage = 10;

  useEffect(() => {
    fetchUsers();
  }, [page, keyword]);

  const fetchUsers = async () => {
    try {
      const { data } = await getUsers({
        page,
        keyword,
      });

      setUsers(data.users);

      setTotalUsers(data.totalUsers);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteHandler = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this user?"
  );

  if (!confirmed) return;

  try {
    await deleteUser(id);

    toast.success("User deleted");

    fetchUsers();
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Delete failed"
    );
  }
};
  return (
  <AdminLayout>

    {/* Header */}

    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">

      <div>

        <h1 className="text-4xl font-bold text-gray-900">
          Users
        </h1>

        <p className="text-gray-500 mt-2">
          Manage registered customers and administrators.
        </p>

      </div>

    </div>

    {/* Statistics */}

    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

      <div className="bg-white rounded-2xl border-t-4 border-purple-500 shadow-sm hover:shadow-xl transition p-6">

        <div className="flex justify-between items-start">

          <div>

            <p className="text-gray-500 text-sm">
              Total Users
            </p>

            <h2 className="text-3xl font-bold mt-3">
              {totalUsers}
            </h2>

          </div>

          <div className="w-14 h-14 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center text-2xl">

            <FaUsers />

          </div>

        </div>

      </div>

    </div>

    {/* Search */}

    <div className="relative mb-8 max-w-md">

      <FaSearch
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="text"
        placeholder="Search users..."
        value={keyword}
        onChange={(e) => {
          setKeyword(e.target.value);
          setPage(1);
        }}
        className="
          w-full
          border
          rounded-xl
          pl-12
          pr-4
          py-3
          focus:ring-2
          focus:ring-blue-500
          outline-none
        "
      />

    </div>

    {/* Table */}

    {/* Desktop Table */}

<div className="hidden lg:block bg-white rounded-2xl shadow-sm border overflow-x-auto">

  <table className="w-full min-w-[900px]">

        <thead className="bg-gray-50">

          <tr>

            <th className="p-5 text-left font-semibold">
              User
            </th>

            <th className="p-5 text-left font-semibold">
              Email
            </th>

            <th className="p-5 text-left font-semibold">
              Role
            </th>

            <th className="p-5 text-left font-semibold">
              Joined
            </th>

            <th className="p-5 text-center font-semibold">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {users.length === 0 ? (

            <tr>

              <td
                colSpan="5"
                className="text-center py-16 text-gray-500"
              >
                No users found.
              </td>

            </tr>

          ) : (

            users.map((user) => (

              <tr
                key={user._id}
                className="border-t hover:bg-gray-50 transition"
              >

                {/* User */}

                <td className="p-5">

                  <div className="flex items-center gap-4">

                    <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center">

                      {user.name.charAt(0).toUpperCase()}

                    </div>

                    <div>

                      <p className="font-semibold">

                        {user.name}

                      </p>

                    </div>

                  </div>

                </td>

                {/* Email */}

                <td className="p-5 text-gray-600">

                  {user.email}

                </td>

                {/* Role */}

                <td className="p-5">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      user.role === "admin"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {user.role}
                  </span>

                </td>

                {/* Date */}

                <td className="p-5 text-gray-600">

                  {new Date(
                    user.createdAt
                  ).toLocaleDateString()}

                </td>

                {/* Actions */}

                <td className="p-5">

                  <div className="flex justify-center gap-3">

                    <Link
                      to={`/admin/users/${user._id}/edit`}
                      className="
                        flex
                        items-center
                        gap-2
                        bg-yellow-500
                        hover:bg-yellow-600
                        text-white
                        px-4
                        py-2
                        rounded-lg
                        transition
                      "
                    >
                      <FaEdit />

                      Edit

                    </Link>

                    <button
                      onClick={() =>
                        deleteHandler(user._id)
                      }
                      className="
                        flex
                        items-center
                        gap-2
                        bg-red-600
                        hover:bg-red-700
                        text-white
                        px-4
                        py-2
                        rounded-lg
                        transition
                      "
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
    {/* Mobile Cards */}

<div className="lg:hidden space-y-4">

  {users.length === 0 ? (

    <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500">
      No users found.
    </div>

  ) : (

    users.map((user) => (

      <div
        key={user._id}
        className="bg-white rounded-2xl shadow border p-5"
      >

        {/* Header */}

        <div className="flex items-center gap-4">

          <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-xl">

            {user.name.charAt(0).toUpperCase()}

          </div>

          <div className="flex-1">

            <h3 className="font-bold text-lg">
              {user.name}
            </h3>

            <p className="text-gray-500 text-sm break-all">
              {user.email}
            </p>

          </div>

        </div>

        {/* Details */}

        <div className="mt-5 space-y-3">

          <div className="flex justify-between">

            <span className="text-gray-500">
              Role
            </span>

            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                user.role === "admin"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {user.role}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-500">
              Joined
            </span>

            <span>
              {new Date(user.createdAt).toLocaleDateString()}
            </span>

          </div>

        </div>

        {/* Buttons */}

        <div className="grid grid-cols-2 gap-3 mt-6">

          <Link
            to={`/admin/users/${user._id}/edit`}
            className="flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-xl transition"
          >
            <FaEdit />
            Edit
          </Link>

          <button
            onClick={() => deleteHandler(user._id)}
            className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl transition"
          >
            <FaTrash />
            Delete
          </button>

        </div>

      </div>

    ))

  )}

</div>

  </AdminLayout>
);
};

export default AdminUsers;