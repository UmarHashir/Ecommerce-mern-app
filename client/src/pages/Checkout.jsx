import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCoupon } from "../context/CouponContext";

const Checkout = () => {
  const navigate = useNavigate();

  const {
    appliedCoupon,
    discount,
  } = useCoupon();

  const [shippingInfo, setShippingInfo] = useState(() => {
    return (
      JSON.parse(localStorage.getItem("shippingInfo")) || {
        fullName: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        postalCode: "",
        country: "",
      }
    );
  });

  const handleChange = (e) => {
    setShippingInfo({
      ...shippingInfo,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "shippingInfo",
      JSON.stringify(shippingInfo)
    );

    navigate("/review-order");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <div className="mb-10">

  <h1 className="text-4xl font-extrabold">
    Checkout
  </h1>

  <p className="text-gray-500 mt-2">
    Complete your shipping information to continue your order.
  </p>

</div>

      <div className="grid lg:grid-cols-3 gap-8">

  <form
    onSubmit={handleSubmit}
    className="lg:col-span-2 bg-white rounded-3xl shadow-lg border border-gray-200 p-8 space-y-5"
  >

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={shippingInfo.fullName}
          onChange={handleChange}
          className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-blue-600 transition"
          required
        />

<div className="mb-6">

  <h2 className="text-2xl font-bold">
    Shipping Information
  </h2>

  <p className="text-gray-500 mt-1">
    Please enter your delivery details.
  </p>

</div>
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={shippingInfo.phone}
          onChange={handleChange}
          className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-blue-600 transition"
          required
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={shippingInfo.address}
          onChange={handleChange}
          className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-blue-600 transition"
          required
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={shippingInfo.city}
          onChange={handleChange}
          className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-blue-600 transition"
          required
        />

        <input
          type="text"
          name="state"
          placeholder="State / Province"
          value={shippingInfo.state}
          onChange={handleChange}
          className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-blue-600 transition"
          required
        />

        <input
          type="text"
          name="postalCode"
          placeholder="Postal Code"
          value={shippingInfo.postalCode}
          onChange={handleChange}
          className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-blue-600 transition"
          required
        />

        <input
          type="text"
          name="country"
          placeholder="Country"
          value={shippingInfo.country}
          onChange={handleChange}
          className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-blue-600 transition"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-lg transition"
        >
          Continue
        </button>

      </form>
      <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8 h-fit sticky top-24">

  <h2 className="text-2xl font-bold mb-6">
    Order Summary
  </h2>

  <div className="space-y-4">

    <div className="flex justify-between">
      <span>Coupon</span>

      <span>
        {appliedCoupon ? appliedCoupon.code : "None"}
      </span>
    </div>

    <div className="flex justify-between">
      <span>Discount</span>

      <span className="text-green-600">
        ${discount.toFixed(2)}
      </span>
    </div>

    <hr />

    <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700">

      Your shipping information will be securely saved before payment.

    </div>

    <div className="mt-6 space-y-2 text-gray-600">

      <div>
        🔒 Secure Checkout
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

    </div>
  );
};

export default Checkout;