import { Link } from "react-router-dom";
import {
  FaUserCircle,
  FaEnvelope,
  FaUserShield,
  FaCalendarAlt,
  FaBoxOpen,
  FaEdit,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-16 text-center">
        Loading Profile...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Header */}

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-10 text-white">

        <div className="flex flex-col md:flex-row items-center gap-8">

          <div className="w-28 h-28 rounded-full bg-white text-blue-600 flex items-center justify-center text-5xl font-bold shadow-lg">

            {user.name?.charAt(0).toUpperCase()}

          </div>

          <div>

            <h1 className="text-4xl font-bold">
              {user.name}
            </h1>

            <p className="text-blue-100 mt-2">
              Welcome back to Cartify
            </p>

          </div>

        </div>

      </div>

      {/* Cards */}

      <div className="grid lg:grid-cols-3 gap-8 mt-10">

        {/* Left */}

        <div className="lg:col-span-2 space-y-8">

          <div className="bg-white rounded-2xl shadow p-8">

            <h2 className="text-2xl font-bold mb-6">
              Account Information
            </h2>

            <div className="space-y-6">

              <div className="flex items-center gap-4">

                <FaUserCircle className="text-2xl text-blue-600" />

                <div>

                  <p className="text-gray-500">
                    Full Name
                  </p>

                  <h3 className="font-semibold text-lg">
                    {user.name}
                  </h3>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <FaEnvelope className="text-2xl text-blue-600" />

                <div>

                  <p className="text-gray-500">
                    Email Address
                  </p>

                  <h3 className="font-semibold text-lg">
                    {user.email}
                  </h3>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <FaUserShield className="text-2xl text-blue-600" />

                <div>

                  <p className="text-gray-500">
                    Account Role
                  </p>

                  <h3 className="font-semibold text-lg capitalize">
                    {user.role}
                  </h3>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <FaCalendarAlt className="text-2xl text-blue-600" />

                <div>

                  <p className="text-gray-500">
                    Member Since
                  </p>

                  <h3 className="font-semibold text-lg">
                    {new Date(
                      user.createdAt
                    ).toLocaleDateString()}
                  </h3>

                </div>

              </div>

            </div>

          </div>

          {/* Address */}

          <div className="bg-white rounded-2xl shadow p-8">

            <h2 className="text-2xl font-bold mb-6">
              Default Shipping Address
            </h2>

            {localStorage.getItem("shippingInfo") ? (
              (() => {
                const address = JSON.parse(
                  localStorage.getItem("shippingInfo")
                );

                return (
                  <div className="flex gap-4">

                    <FaMapMarkerAlt className="text-red-500 text-2xl mt-1" />

                    <div>

                      <p className="font-semibold">
                        {address.fullName}
                      </p>

                      <p>
                        {address.address}
                      </p>

                      <p>
                        {address.city}, {address.state}
                      </p>

                      <p>
                        {address.country}
                      </p>

                      <p>
                        {address.phone}
                      </p>

                    </div>

                  </div>
                );
              })()
            ) : (
              <p className="text-gray-500">
                No shipping address saved yet.
              </p>
            )}

          </div>

        </div>

        {/* Right */}

        <div className="space-y-6">

          <div className="bg-white rounded-2xl shadow p-8">

            <h2 className="text-xl font-bold mb-6">
              Quick Actions
            </h2>

            <div className="space-y-4">

              <Link
                to="/my-orders"
                className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-xl font-semibold"
              >
                <FaBoxOpen />

                My Orders
              </Link>

              <Link
  to="/profile/edit"
  className="w-full flex items-center justify-center gap-3 border border-blue-600 text-blue-600 hover:bg-blue-50 transition py-3 rounded-xl font-semibold"
>
  <FaEdit />
  Edit Profile
</Link>

            </div>

          </div>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl text-white p-8">

            <h2 className="text-2xl font-bold">
              Cartify
            </h2>

            <p className="mt-4 text-blue-100 leading-7">

              Manage your account, track orders,
              update your profile, and enjoy a
              seamless shopping experience.

            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;