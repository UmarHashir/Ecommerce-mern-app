import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyOrders } from "../services/orderService";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } =
        await getMyOrders();

      setOrders(data.orders);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto py-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <div className="mb-10">

  <h1 className="text-4xl font-extrabold">
    My Orders
  </h1>

  <p className="text-gray-500 mt-2">
    Track your purchases and view your complete order history.
  </p>

</div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-lg border border-gray-200 py-20 text-center">
          <h2 className="text-3xl font-bold">
  No Orders Yet
</h2>

<p className="text-gray-500 mt-4">
  You haven't placed any orders yet.
</p>

<Link
  to="/shop"
  className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
>
  Continue Shopping
</Link>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-3xl shadow-xl border border-gray-200">

          <table className="w-full">

            <thead className="bg-gray-50 text-gray-700 uppercase text-sm tracking-wide">

              <tr>

                <th className="text-left p-4">
                  Order ID
                </th>

                <th className="text-left p-4">
                  Date
                </th>

                <th className="text-left p-4">
                  Total
                </th>

                <th className="text-left p-4">
                  Payment
                </th>

                <th className="text-left p-4">
                  Status
                </th>

                <th className="text-left p-4">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {orders.map((order) => (

                <tr
                  key={order._id}
                  className="border-t hover:bg-blue-50 transition"
                >

                  <td className="p-4">
                   #
{order._id.slice(-8).toUpperCase()}
                  </td>

                  <td className="p-4">
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString()}
                  </td>

                  <td className="p-4">
                    ${order.totalPrice}
                  </td>

                  <td className="p-4">

                    <span
  className={`px-3 py-1 rounded-full text-sm font-semibold ${
    order.isPaid
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700"
  }`}
>
  {order.isPaid ? "Paid" : "Unpaid"}
</span>

                  </td>

                  <td className="p-4">

                    <span
  className={`px-3 py-1 rounded-full text-sm font-semibold ${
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

                  <td className="p-4">

                    <Link
                      to={`/orders/${order._id}`}
                      className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                    >
                      View
                    </Link>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      )}

    </div>
  );
};

export default MyOrders;