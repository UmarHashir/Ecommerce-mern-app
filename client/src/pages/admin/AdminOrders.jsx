import { useMemo,useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import DashboardStatCard from "../../components/admin/DashboardStatCard";
import {
  FaSearch,
} from "react-icons/fa";
import AdminLayout from "../../components/admin/AdminLayout";

import {
  getAllOrders,
  updateOrderStatus,
} from "../../services/orderService";
const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => {
  return orders.filter((order) => {
    const keyword = search.toLowerCase();

    return (
      order._id.toLowerCase().includes(keyword) ||
      order.user?.name
        ?.toLowerCase()
        .includes(keyword)
    );
  });
}, [orders, search]);

  const fetchOrders = async () => {
    try {
      const { data } = await getAllOrders();

      setOrders(data.orders);
    } catch (error) {
      console.error(error);
    }
  };

  const updateStatusHandler = async (
  id,
  status
) => {
  try {
    await updateOrderStatus(id, status);

    toast.success("Order updated");

    fetchOrders();
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Failed to update order"
    );
  }
};
  return (
    <AdminLayout>
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6 mb-8">

  <div>

    <h1 className="text-4xl font-extrabold">
      Orders
    </h1>

    <p className="text-gray-500 mt-2">
      Manage customer orders and delivery status.
    </p>

  </div>

  <div className="relative w-full lg:w-80">

    <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

    <input
      type="text"
      placeholder="Search order..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
      className="w-full border rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-blue-500 outline-none"
    />

  </div>

</div>

<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

  <DashboardStatCard
    title="Total Orders"
    value={orders.length}
  />

  <DashboardStatCard
    title="Processing"
    value={
      orders.filter(
        (o) =>
          o.orderStatus === "Processing"
      ).length
    }
  />

  <DashboardStatCard
    title="Delivered"
    value={
      orders.filter(
        (o) =>
          o.orderStatus === "Delivered"
      ).length
    }
  />

  <DashboardStatCard
    title="Cancelled"
    value={
      orders.filter(
        (o) =>
          o.orderStatus === "Cancelled"
      ).length
    }
  />

</div>

      {/* Desktop Table */}
<div className="hidden lg:block bg-white rounded-2xl shadow-sm border overflow-x-auto">

<table className="w-full min-w-[1100px]">

<thead className="bg-gray-50">

<tr>

<th className="px-6 py-4 text-left font-semibold">
Order
</th>

<th className="px-6 py-4 text-left font-semibold">
Customer
</th>

<th className="px-6 py-4 text-left font-semibold">
Amount
</th>

<th className="px-6 py-4 text-left font-semibold">
Payment
</th>

<th className="px-6 py-4 text-left font-semibold">
Status
</th>

<th className="px-6 py-4 text-left font-semibold">
Date
</th>

<th className="px-6 py-4 text-left font-semibold">
Actions
</th>

</tr>

</thead>

<tbody>

{filteredOrders.length === 0 ? (

<tr>

<td
colSpan={7}
className="text-center py-12 text-gray-500"
>

No Orders Found

</td>

</tr>

) : (

filteredOrders.map((order) => (

<tr
key={order._id}
className="border-t hover:bg-gray-50 transition"
>

<td className="px-6 py-5">

<div>

<p className="font-semibold">
#{order._id.slice(-8)}
</p>

<p className="text-sm text-gray-500">
{order.orderItems.length} Items
</p>

</div>

</td>

<td className="px-6 py-5">

<div className="flex items-center gap-3">

<div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-semibold text-blue-700">

{order.user?.name?.charAt(0)}

</div>

<div>

<p className="font-medium">

{order.user?.name}

</p>

</div>

</div>

</td>

<td className="px-6 py-5 font-semibold">

${order.totalPrice.toFixed(2)}

</td>

<td className="px-6 py-5">

<span
className={`px-3 py-1 rounded-full text-xs font-semibold ${
order.isPaid
? "bg-green-100 text-green-700"
: "bg-red-100 text-red-700"
}`}
>

{order.isPaid ? "Paid" : "Unpaid"}

</span>

</td>

<td className="px-6 py-5">

<span
className={`px-3 py-1 rounded-full text-xs font-semibold ${
order.orderStatus === "Delivered"
? "bg-green-100 text-green-700"
: order.orderStatus === "Shipped"
? "bg-blue-100 text-blue-700"
: order.orderStatus === "Processing"
? "bg-yellow-100 text-yellow-700"
: "bg-red-100 text-red-700"
}`}
>

{order.orderStatus}

</span>

</td>

<td className="px-6 py-5 text-gray-500">

{new Date(
order.createdAt
).toLocaleDateString()}

</td>

<td className="px-6 py-5">

<div className="flex flex-col gap-2">

<Link
to={`/admin/orders/${order._id}`}
className="bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded-lg transition"
>

View Details

</Link>

<select
value={order.orderStatus}
onChange={(e)=>
updateStatusHandler(
order._id,
e.target.value
)
}
className="border rounded-lg px-3 py-2"
>

<option value="Processing">
Processing
</option>

<option value="Shipped">
Shipped
</option>

<option value="Delivered">
Delivered
</option>

<option value="Cancelled">
Cancelled
</option>

</select>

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

  {filteredOrders.length === 0 ? (

    <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500">
      No Orders Found
    </div>

  ) : (

    filteredOrders.map((order) => (

      <div
        key={order._id}
        className="bg-white rounded-2xl shadow border p-5"
      >

        <div className="flex justify-between items-start">

          <div>

            <h3 className="font-bold text-lg">
              #{order._id.slice(-8)}
            </h3>

            <p className="text-sm text-gray-500">
              {order.orderItems.length} Items
            </p>

          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              order.isPaid
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {order.isPaid ? "Paid" : "Unpaid"}
          </span>

        </div>

        <div className="mt-5 space-y-3">

          <div className="flex justify-between">

            <span className="text-gray-500">
              Customer
            </span>

            <span className="font-medium">
              {order.user?.name}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-500">
              Amount
            </span>

            <span className="font-semibold text-green-600">
              ${order.totalPrice.toFixed(2)}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-500">
              Status
            </span>

            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                order.orderStatus === "Delivered"
                  ? "bg-green-100 text-green-700"
                  : order.orderStatus === "Shipped"
                  ? "bg-blue-100 text-blue-700"
                  : order.orderStatus === "Processing"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {order.orderStatus}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="text-gray-500">
              Date
            </span>

            <span>
              {new Date(order.createdAt).toLocaleDateString()}
            </span>

          </div>

        </div>

        <div className="mt-5 space-y-3">

          <Link
            to={`/admin/orders/${order._id}`}
            className="block w-full bg-blue-600 text-white text-center py-3 rounded-xl hover:bg-blue-700 transition"
          >
            View Details
          </Link>

          <select
            value={order.orderStatus}
            onChange={(e) =>
              updateStatusHandler(
                order._id,
                e.target.value
              )
            }
            className="w-full border rounded-xl px-4 py-3"
          >
            <option value="Processing">
              Processing
            </option>

            <option value="Shipped">
              Shipped
            </option>

            <option value="Delivered">
              Delivered
            </option>

            <option value="Cancelled">
              Cancelled
            </option>

          </select>

        </div>

      </div>

    ))

  )}

</div>
    </AdminLayout>
  );
};

export default AdminOrders;