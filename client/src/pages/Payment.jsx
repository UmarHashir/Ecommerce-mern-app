import { Elements } from "@stripe/react-stripe-js";
import { useLocation } from "react-router-dom";
import { stripePromise } from "../config/stripe";
import PaymentForm from "../components/payment/PaymentForm";
import { Link } from "react-router-dom";
const Payment = () => {
  const location = useLocation();

  const { clientSecret } =
    location.state || {};

  if (!clientSecret) {
    return (
      <div className="max-w-xl mx-auto mt-20 bg-white rounded-3xl shadow-lg p-10 text-center">

<h2 className="text-3xl font-bold mb-4">

Payment Session Expired

</h2>

<p className="text-gray-500">

Please return to your cart and start checkout again.

</p>
<Link
        to="/cart"
        className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
      >
        Return to Cart
      </Link>

</div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-10">


  <h1 className="text-4xl font-extrabold">
    Secure Payment
  </h1>

  <p className="text-gray-500 mt-2">
    Complete your payment securely with Stripe.
  </p>

</div>
      <div className="grid lg:grid-cols-3 gap-8">

  <div className="lg:col-span-2">

    <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8">

      <Elements
        stripe={stripePromise}
        options={{
          clientSecret,
        }}
      >
        <PaymentForm />
      </Elements>

    </div>

  </div>
  <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8 h-fit sticky top-24">

  <h2 className="text-2xl font-bold mb-6">
    Payment Security
  </h2>

  <div className="space-y-5">

    <div>

      🔒 SSL Encrypted Payment

    </div>

    <div>

      💳 Powered by Stripe

    </div>

    <div>

      🛡 PCI DSS Compliant

    </div>

    <div>

      🚚 Fast & Secure Checkout

    </div>

    <div>

      ↩ Easy Refund Policy

    </div>

  </div>

  <div className="mt-8 rounded-xl bg-blue-50 p-5 text-blue-700">

    Your payment information is never stored on our servers.

  </div>

</div>

    </div></div>
  );
};

export default Payment;