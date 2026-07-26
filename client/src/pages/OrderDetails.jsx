import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOrderById } from "../services/orderService";
import { downloadInvoice } from "../services/orderService";
import { toast } from "react-hot-toast";
const OrderDetails = () => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);

   const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchOrder();
  }, []);

  const fetchOrder = async () => {
  try {
    setLoading(true);

    const { data } =
      await getOrderById(id);

    setOrder(data.order);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  const downloadInvoiceHandler =
  async () => {
    try {
      const token =
        localStorage.getItem("token");

      const response =
        await downloadInvoice(
          order._id,
          token
        );

      const url =
        window.URL.createObjectURL(
          new Blob([response.data])
        );

      const link =
        document.createElement("a");

      link.href = url;

      link.download = `invoice-${order._id}.pdf`;

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);

      toast.success(
        "Invoice downloaded"
      );
    } catch (error) {
      toast.error(
        "Failed to download invoice"
      );
    }
  };

if (loading) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 text-center">
      Loading Order...
    </div>
  );
}

  return (
  <div className="max-w-7xl mx-auto px-6 py-10">
    <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-10">

  <div>

    <h1 className="text-4xl font-bold">
      Order Details
    </h1>

    <p className="text-gray-500 mt-2">
      Placed on{" "}
      {new Date(
        order.createdAt
      ).toLocaleDateString()}
    </p>

  </div>

  <span className="mt-5 lg:mt-0 bg-gray-100 px-5 py-2 rounded-full font-semibold">
    #{order._id.slice(-8)}
  </span>

</div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

      {/* Left Side */}
      <div className="lg:col-span-2 space-y-6">

        {/* Shipping */}
        <div className="border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">
            Shipping Information
          </h2>

          <p>
            <strong>Name:</strong>{" "}
            {order.shippingInfo.fullName}
          </p>

          <p>
            <strong>Phone:</strong>{" "}
            {order.shippingInfo.phone}
          </p>

          <p>
            <strong>Address:</strong>{" "}
            {order.shippingInfo.address}
          </p>

          <p>
            {order.shippingInfo.city},{" "}
            {order.shippingInfo.state}
          </p>

          <p>
            {order.shippingInfo.postalCode}
          </p>

          <p>
            {order.shippingInfo.country}
          </p>
        </div>

        {/* Products */}
        <div className="border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-5">
            Ordered Products
          </h2>

          <div className="space-y-5">
            {order.orderItems.map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-5 rounded-xl border p-4 hover:shadow-md transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-xl border"
                />

                <div className="flex-1">
                  <h3 className="font-semibold">
                    {item.name}
                  </h3>

                  <p className="text-gray-500">
Qty : {item.quantity}
</p>

<p className="font-medium text-blue-600 mt-1">
${item.price.toFixed(2)} each
</p>
                </div>

                <div className="font-bold">
                  $
                  {(
                    item.price *
                    item.quantity
                  ).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Right Side */}
      <div className="border rounded-2xl p-6 shadow-sm h-fit sticky top-24">

        <h2 className="text-xl font-semibold mb-6">
          Order Summary
        </h2>

        <div className="flex justify-between mb-3">
          <span>Subtotal</span>
          <span>
            ${order.itemsPrice.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between mb-3">
          <span>Shipping</span>
          <span>
            {order.shippingPrice === 0
              ? "Free"
              : `$${order.shippingPrice}`}
          </span>
        </div>

        {order.coupon && (
          <div className="flex justify-between mb-3 text-green-600">
            <span>
              Coupon ({order.coupon.code})
            </span>

            <span>
              -$
              {order.coupon.discountAmount.toFixed(
                2
              )}
            </span>
          </div>
        )}

        <hr className="my-4" />

        <div className="flex justify-between text-xl font-bold">
          <span>Total</span>

          <span>
            ${order.totalPrice.toFixed(2)}
          </span>
        </div>

        <div className="mt-8 space-y-3">

          <div className="flex justify-between">
            <span>Payment</span>

           <span
className={`px-3 py-1 rounded-full text-sm font-semibold ${
order.isPaid
? "bg-green-100 text-green-700"
: "bg-red-100 text-red-700"
}`}
>
              {order.isPaid
                ? "Paid"
                : "Unpaid"}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Status</span>

            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
order.orderStatus === "Delivered"
? "bg-green-100 text-green-700"
: order.orderStatus === "Shipped"
? "bg-blue-100 text-blue-700"
: order.orderStatus === "Processing"
? "bg-yellow-100 text-yellow-700"
: "bg-red-100 text-red-700"
}`}>
              {order.orderStatus}
            </span>
          </div>

        </div>
        <button
  onClick={downloadInvoiceHandler}
  className="w-full mt-8 bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow hover:shadow-lg"
>
  📄 Download Invoice
</button>

      </div>

    </div>
  </div>
);
};

export default OrderDetails;