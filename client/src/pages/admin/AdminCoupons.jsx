import { useEffect, useMemo, useState } from "react";
import {
  FaTicketAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import AdminLayout from "../../components/admin/AdminLayout";

import {
  getCoupons,
  deleteCoupon,
} from "../../services/couponService";

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    try {
      const { data } =
        await getCoupons();

      setCoupons(data.coupons);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteHandler = async (id) => {
    if (
      !window.confirm(
        "Delete this coupon?"
      )
    )
      return;

    try {
      await deleteCoupon(id);

      toast.success(
        "Coupon deleted"
      );

      fetchCoupons();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Delete failed"
      );
    }
  };

  const filteredCoupons =
    coupons.filter((coupon) =>
      coupon.code
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  const activeCoupons =
    coupons.filter(
      (coupon) => coupon.isActive
    ).length;

  const inactiveCoupons =
    coupons.length - activeCoupons;

  const totalUsage = useMemo(() => {
    return coupons.reduce(
      (sum, coupon) =>
        sum + coupon.usedCount,
      0
    );
  }, [coupons]);

  const StatCard = ({
    title,
    value,
    icon,
    color,
    bg,
    border,
  }) => (
    <div
      className={`bg-white rounded-2xl border-t-4 ${border} shadow-sm hover:shadow-lg transition-all p-6`}
    >
      <div className="flex justify-between items-start">

        <div>

          <p className="text-sm text-gray-500 font-medium">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-3">
            {value}
          </h2>

        </div>

        <div
          className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${bg} ${color}`}
        >
          {icon}
        </div>

      </div>
    </div>
  );

  return (
    <AdminLayout>

      {/* Header */}

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5 mb-8">

        <div>

          <h1 className="text-3xl font-bold">
            Coupon Management
          </h1>

          <p className="text-gray-500 mt-2">
            Create, edit and manage
            discount coupons.
          </p>

        </div>

        <Link
          to="/admin/coupons/new"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition"
        >
          <FaPlus />
          Add Coupon
        </Link>

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        <StatCard
          title="Total Coupons"
          value={coupons.length}
          icon={<FaTicketAlt />}
          color="text-orange-600"
          bg="bg-orange-100"
          border="border-orange-500"
        />

        <StatCard
          title="Active Coupons"
          value={activeCoupons}
          icon={<FaCheckCircle />}
          color="text-green-600"
          bg="bg-green-100"
          border="border-green-500"
        />

        <StatCard
          title="Inactive Coupons"
          value={inactiveCoupons}
          icon={<FaTimesCircle />}
          color="text-red-600"
          bg="bg-red-100"
          border="border-red-500"
        />

        <StatCard
          title="Total Usage"
          value={totalUsage}
          icon={<FaTicketAlt />}
          color="text-blue-600"
          bg="bg-blue-100"
          border="border-blue-500"
        />

      </div>

      {/* Search */}

      <div className="relative mb-8">

        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

        <input
          type="text"
          placeholder="Search coupon code..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full md:w-96 border rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
        />

      </div>

      {/* Table */}

      {/* Desktop Table */}

<div className="hidden lg:block bg-white rounded-2xl shadow-sm border overflow-x-auto">

  <table className="w-full min-w-[1100px]">

          <thead className="bg-gray-50">

            <tr>

              <th className="text-left px-6 py-4 font-semibold">
                Code
              </th>

              <th className="text-left px-6 py-4 font-semibold">
                Discount
              </th>

              <th className="text-left px-6 py-4 font-semibold">
                Minimum Order
              </th>

              <th className="text-left px-6 py-4 font-semibold">
                Usage
              </th>

              <th className="text-left px-6 py-4 font-semibold">
                Expiry
              </th>

              <th className="text-left px-6 py-4 font-semibold">
                Status
              </th>

              <th className="text-center px-6 py-4 font-semibold">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredCoupons.length === 0 ? (
              <tr>

                <td
                  colSpan={7}
                  className="py-16 text-center text-gray-500"
                >
                  No coupons found.
                </td>

              </tr>
            ) : (
              filteredCoupons.map(
                (coupon) => (
                  <tr
                    key={coupon._id}
                    className="border-t hover:bg-gray-50 transition"
                  >

                    <td className="px-6 py-4 font-semibold">
                      {coupon.code}
                    </td>

                    <td className="px-6 py-4">
                      {coupon.discountType ===
                      "percentage"
                        ? `${coupon.discountValue}%`
                        : `$${coupon.discountValue}`}
                    </td>

                    <td className="px-6 py-4">
                      $
                      {coupon.minimumOrder}
                    </td>

                    <td className="px-6 py-4">
                      {coupon.usedCount} /
                      {
                        coupon.usageLimit
                      }
                    </td>

                    <td className="px-6 py-4">
                      {new Date(
                        coupon.expiresAt
                      ).toLocaleDateString()}
                    </td>

                    <td className="px-6 py-4">

                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          coupon.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {coupon.isActive
                          ? "Active"
                          : "Inactive"}
                      </span>

                    </td>

                    <td className="px-6 py-4">

                      <div className="flex justify-center gap-3">

                        <Link
                          to={`/admin/coupons/${coupon._id}/edit`}
                          className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
                        >
                          <FaEdit />
                          Edit
                        </Link>

                        <button
                          onClick={() =>
                            deleteHandler(
                              coupon._id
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
      {/* Mobile Cards */}

{/* Mobile Cards */}

<div className="lg:hidden space-y-4">

  {filteredCoupons.length === 0 ? (

    <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500">
      No coupons found.
    </div>

  ) : (

    filteredCoupons.map((coupon) => (

      <div
        key={coupon._id}
        className="bg-white rounded-2xl shadow border p-5"
      >

        {/* Header */}

        <div className="flex justify-between items-start">

          <div>

            <h3 className="text-xl font-bold">
              {coupon.code}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {coupon.discountType === "percentage"
                ? `${coupon.discountValue}% Discount`
                : `$${coupon.discountValue} Discount`}
            </p>

          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              coupon.isActive
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {coupon.isActive ? "Active" : "Inactive"}
          </span>

        </div>

        {/* Details */}

        <div className="mt-5 space-y-3">

          <div className="flex justify-between">

            <span className="text-gray-500">
              Minimum Order
            </span>

            <span>
              ${coupon.minimumOrder}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-500">
              Usage
            </span>

            <span>
              {coupon.usedCount} / {coupon.usageLimit}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-500">
              Expiry
            </span>

            <span>
              {new Date(
                coupon.expiresAt
              ).toLocaleDateString()}
            </span>

          </div>

        </div>

        {/* Buttons */}

        <div className="grid grid-cols-2 gap-3 mt-6">

          <Link
            to={`/admin/coupons/${coupon._id}/edit`}
            className="flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-xl transition"
          >
            <FaEdit />
            Edit
          </Link>

          <button
            onClick={() =>
              deleteHandler(coupon._id)
            }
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

export default AdminCoupons;