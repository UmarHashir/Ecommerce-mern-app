import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/productService";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaShoppingBag,
  FaTruck,
  FaShieldAlt,
} from "react-icons/fa";

const HeroSection = () => {
  const [productCount, setProductCount] = useState(null);

  useEffect(() => {
    getProducts({ limit: 1 })
      .then((data) => setProductCount(data.totalProducts))
      .catch(() => setProductCount(null));
  }, []);
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-slate-100">

      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >

            <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium">

              <FaShoppingBag />

              Quality Products, Honest Prices

            </span>

            <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mt-6">

              Shop Smarter

              <span className="text-blue-600">

                {" "}with Cartify

              </span>

            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-8">

              Discover premium electronics, fashion,
              accessories and much more with secure
              payments, fast delivery and amazing deals.

            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <Link
                to="/shop"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition"
              >
                Shop Now

                <FaArrowRight />
              </Link>

              <Link
                to="/shop"
                className="border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600 px-8 py-4 rounded-xl font-semibold transition"
              >
                Explore Products
              </Link>

            </div>

            <div className="grid grid-cols-3 gap-8 mt-14">

              <div>

                <h2 className="text-3xl font-bold">
                  {productCount ?? "—"}
                </h2>

                <p className="text-gray-500">
                  Products in Catalog
                </p>

              </div>

              <div>

                <h2 className="text-3xl font-bold">
                  Secure
                </h2>

                <p className="text-gray-500">
                  Stripe Checkout
                </p>

              </div>

              <div>

                <h2 className="text-3xl font-bold">
                  Fast
                </h2>

                <p className="text-gray-500">
                  Delivery in Pakistan
                </p>

              </div>

            </div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >

            <div className="bg-white rounded-3xl shadow-2xl p-8">

              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900"
                alt="Product"
                className="rounded-2xl"
              />

            </div>

            <div className="absolute -bottom-8 -left-6 bg-white rounded-2xl shadow-xl px-6 py-4 flex items-center gap-4">

              <FaTruck className="text-green-600 text-2xl" />

              <div>

                <h3 className="font-bold">
                  Free Shipping
                </h3>

                <p className="text-sm text-gray-500">
                  On orders over $100
                </p>

              </div>

            </div>

            <div className="absolute -top-6 -right-6 bg-blue-600 text-white rounded-2xl shadow-xl px-6 py-4 flex items-center gap-3">

              <FaShieldAlt />

              Secure Checkout

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default HeroSection;