import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}

          <div>

            <h2 className="text-3xl font-bold text-white">
              Cartify
            </h2>

            <p className="mt-4 leading-7 text-gray-400">
              Cartify is a modern MERN Stack
              eCommerce platform delivering
              premium shopping experiences with
              secure payments, fast delivery,
              and a beautiful user interface.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">
              Quick Links
            </h3>

            <div className="space-y-3">

              <Link
                to="/"
                className="block hover:text-white transition"
              >
                Home
              </Link>

              <Link
                to="/shop"
                className="block hover:text-white transition"
              >
                Shop
              </Link>

              <Link
                to="/wishlist"
                className="block hover:text-white transition"
              >
                Wishlist
              </Link>

              <Link
                to="/cart"
                className="block hover:text-white transition"
              >
                Cart
              </Link>

            </div>

          </div>

          {/* Customer */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">
              Customer
            </h3>

            <div className="space-y-3">

              <Link
                to="/profile"
                className="block hover:text-white transition"
              >
                My Account
              </Link>

              <Link
                to="/my-orders"
                className="block hover:text-white transition"
              >
                My Orders
              </Link>

              <p className="hover:text-white transition cursor-pointer">
                Privacy Policy
              </p>

              <p className="hover:text-white transition cursor-pointer">
                Terms & Conditions
              </p>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">
              Contact
            </h3>

            <div className="space-y-4">

              <div className="flex gap-3">

                <FaMapMarkerAlt className="mt-1 text-blue-400" />

                <span>
                  Pakistan
                </span>

              </div>

              <div className="flex gap-3">

                <FaEnvelope className="mt-1 text-blue-400" />

                <span>
                  support@cartify.com
                </span>

              </div>

              <div className="flex gap-3">

                <FaPhoneAlt className="mt-1 text-blue-400" />

                <span>
                  +92 300 1234567
                </span>

              </div>

            </div>

            {/* Social */}

            <div className="flex gap-4 mt-8">

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-500 transition"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition"
              >
                <FaGithub />
              </a>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-center md:text-left">
            © 2026 Cartify. All rights reserved.
          </p>

          <p className="text-gray-500 text-center md:text-right">
            Built with ❤️ using MERN Stack
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;