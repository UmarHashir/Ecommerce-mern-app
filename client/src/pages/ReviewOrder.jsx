import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { createOrder } from "../services/orderService";

import { useCart } from "../context/CartContext";
import { useCoupon } from "../context/CouponContext";
import { createPaymentIntent } from "../services/paymentService";

const ReviewOrder = () => {
  const { cartItems, clearCart } = useCart();
  const {
  appliedCoupon,
  discount,
  removeCoupon,
} = useCoupon();

const navigate = useNavigate();
const [loading, setLoading] = useState(false);

  const shippingInfo = JSON.parse(
    localStorage.getItem("shippingInfo")
  );

  const subtotal = cartItems.reduce((acc, item) => {
    const price =
      item.discountPrice > 0
        ? item.discountPrice
        : item.price;

    return acc + price * item.quantity;
  }, 0);

  const shipping = subtotal > 100 ? 0 : 10;
  const total = Math.max(
  subtotal + shipping - discount,
  0
);

  const placeOrderHandler = async () => {
  if (loading) return;

  setLoading(true);

  try {
    const orderItems = cartItems.map((item) => ({
      product: item._id,
      name: item.name,
      image: item.images[0]?.url,
      price:
        item.discountPrice > 0
          ? item.discountPrice
          : item.price,
      quantity: item.quantity,
    }));

    //console.log("Applied Coupon:", appliedCoupon);
    const { data } =
  await createPaymentIntent(total);

navigate("/payment", {
  state: {
    clientSecret: data.clientSecret,

    orderData: {
      orderItems,
      shippingInfo,
      itemsPrice: subtotal,
      shippingPrice: shipping,
      coupon: appliedCoupon,
    },
  },
});
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Failed to create payment"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <div className="mb-10">

  <h1 className="text-4xl font-extrabold">
    Review Your Order
  </h1>

  <p className="text-gray-500 mt-2">
    Please review your order details before proceeding to payment.
  </p>

</div>

<div className="grid lg:grid-cols-3 gap-8">

<div className="lg:col-span-2 space-y-8">
  {/* Shipping Info */}

      <div className="bg-white rounded-3xl border border-gray-200 shadow-lg p-8">

        <h2 className="text-xl font-semibold mb-4">
          📍 Shipping Information
        </h2>

        <p className="font-semibold text-lg">
  {shippingInfo.fullName}
</p>

<p className="text-gray-600 mt-2">
  {shippingInfo.phone}
</p>

<p className="text-gray-600">
  {shippingInfo.address}
</p>

<p className="text-gray-600">
  {shippingInfo.city}, {shippingInfo.state}
</p>

<p className="text-gray-600">
  {shippingInfo.postalCode}
</p>

<p className="text-gray-600">
  {shippingInfo.country}
</p>

      </div>

      {/* Cart Items */}

      <div className="border rounded-lg p-5 mb-8">

        <h2 className="text-xl font-semibold mb-4">
          Products
        </h2>

        {cartItems.map((item) => (
          <div
  key={item._id}
  className="flex items-center justify-between border-b py-4"
>

<div className="flex items-center gap-4">

<img
src={item.images[0]?.url}
alt={item.name}
className="w-20 h-20 rounded-xl object-cover bg-gray-100"
/>

<div>

<h3 className="font-semibold">

{item.name}

</h3>

<p className="text-gray-500">

Qty: {item.quantity}

</p>

</div>

</div>

<p className="font-bold text-blue-600">

$

{(
(item.discountPrice > 0
? item.discountPrice
: item.price)
*
item.quantity
).toFixed(2)}

</p>

</div>        ))}

      </div>
</div>

      

      {/* Order Summary */}

      <div className="sticky top-24 bg-white rounded-3xl border border-gray-200 shadow-lg p-8 h-fit">

        <div className="flex justify-between mb-3">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-3">
          <span>Shipping</span>
          <span>
            {shipping === 0 ? "Free" : `$${shipping}`}
          </span>
        </div>

        {appliedCoupon && (

<div className="flex justify-between mb-3">

<span>Coupon</span>

<span className="text-green-600">

{appliedCoupon.code}

</span>

</div>

)}

        {discount > 0 && (
  <div className="flex justify-between mb-3 text-green-600">
    <span>Discount</span>

    <span>
      -${discount.toFixed(2)}
    </span>
  </div>
)}

        <div className="flex justify-between text-2xl font-extrabold border-t pt-5 mt-5">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <button
  onClick={placeOrderHandler}
  disabled={loading}
  className={`w-full mt-8 py-4 rounded-xl text-lg font-bold transition ${
loading
? "bg-gray-400 cursor-not-allowed"
: "bg-blue-600 hover:bg-blue-700 text-white"
}`}
>
  {loading ? "Placing Order..." : "Place Order"}
</button>

<div className="mt-8 space-y-3 text-gray-600">

<div>

🔒 Secure Payment with Stripe

</div>

<div>

🚚 Fast Delivery

</div>

<div>

↩ Easy Returns

</div>

</div>

      </div>
</div>
    </div>
  );
};

export default ReviewOrder;