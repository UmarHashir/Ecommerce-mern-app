import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { createOrder } from "../../services/orderService";
import { useCart } from "../../context/CartContext";
import { useCoupon } from "../../context/CouponContext";
import toast from "react-hot-toast";

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const navigate = useNavigate();
  const location = useLocation();

  const { clearCart } = useCart();

const { removeCoupon } = useCoupon();

  const { clientSecret, orderData } =
    location.state || {};

  const [loading, setLoading] =
    useState(false);

  const submitHandler = async (e) => {
  e.preventDefault();

  if (!stripe || !elements) return;

  setLoading(true);

  try {
    const cardElement =
      elements.getElement(CardElement);

    const { error, paymentIntent } =
      await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardElement,
          },
        }
      );

    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    if (paymentIntent.status === "succeeded") {
      await createOrder({
        ...orderData,
        paymentIntentId: paymentIntent.id,
      });

      clearCart();

      removeCoupon();

      localStorage.removeItem(
        "shippingInfo"
      );

      toast.success("Payment Successful!");

setTimeout(() => {
  navigate("/order-success");
}, 1200);
    }
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
        "Payment failed"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <form
  onSubmit={submitHandler}
  className="space-y-8"
>
      <div>

  <h2 className="text-3xl font-bold">
    Payment Details
  </h2>

  <p className="text-gray-500 mt-2">
    Enter your debit or credit card information.
  </p>

</div>

      <div className="rounded-2xl border-2 border-gray-200 p-5 transition hover:border-blue-500">
        <CardElement
  options={{
    style: {
      base: {
        fontSize: "18px",
        color: "#1f2937",
        fontFamily: "Inter, sans-serif",
        "::placeholder": {
          color: "#9ca3af",
        },
      },
      invalid: {
        color: "#ef4444",
      },
    },
  }}
/>
      </div>
      <div className="rounded-xl bg-blue-50 p-4 text-blue-700">

🔒 Your card information is encrypted and securely processed by Stripe.

</div>

      <button
        disabled={loading}
        className={`w-full py-4 rounded-xl text-lg font-bold transition ${
loading
? "bg-gray-400 cursor-not-allowed"
: "bg-blue-600 hover:bg-blue-700 text-white"
}`}
      >
        {loading
  ? "Processing Secure Payment..."
  : "Complete Payment"}
      </button>
      <div className="grid grid-cols-2 gap-4 mt-6">

  <div className="rounded-xl border p-4 text-center">

    🔒

    <p className="font-semibold mt-2">
      SSL Protected
    </p>

  </div>

  <div className="rounded-xl border p-4 text-center">

    💳

    <p className="font-semibold mt-2">
      Stripe Secure
    </p>

  </div>

</div>
<div className="mt-6 rounded-xl bg-gray-50 p-5">

<h3 className="font-semibold mb-2">

Before you pay

</h3>

<ul className="text-gray-600 text-sm space-y-2">

<li>• Double-check your shipping address.</li>

<li>• Ensure your card has sufficient balance.</li>

<li>• Do not refresh the page while payment is processing.</li>

</ul>

</div>
    

      
    </form>
  );
};

export default PaymentForm;