import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  FaArrowLeft,
  FaPlus,
  FaTags,
} from "react-icons/fa";

import { toast } from "react-hot-toast";

import AdminLayout from "../../components/admin/AdminLayout";
import CouponForm from "../../components/admin/CouponForm";

import { createCoupon } from "../../services/couponService";

const AddCoupon = () => {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      code: "",
      discountType: "percentage",
      discountValue: "",
      minimumOrder: 0,
      usageLimit: 100,
      expiresAt: "",
      isActive: true,
    });

  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await createCoupon(formData);

      toast.success(
        "Coupon created successfully"
      );

      navigate("/admin/coupons");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to create coupon"
      );
    }
  };

  return (
    <AdminLayout>

      {/* Header */}

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5 mb-8">

        <div className="flex items-center gap-4">

          <div className="w-16 h-16 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center text-3xl">
            <FaTags />
          </div>

          <div>

            <h1 className="text-3xl font-bold">
              Create Coupon
            </h1>

            <p className="text-gray-500 mt-2">
              Create discount coupons for
              your customers and boost
              sales.
            </p>

          </div>

        </div>

        <Link
          to="/admin/coupons"
          className="flex items-center gap-2 bg-white border shadow-sm px-5 py-3 rounded-xl hover:bg-gray-50 transition"
        >
          <FaArrowLeft />
          Back to Coupons
        </Link>

      </div>

      {/* Form Card */}

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

        <div className="border-b px-8 py-6">

          <div className="flex items-center gap-3">

            <FaPlus className="text-green-600 text-xl" />

            <div>

              <h2 className="text-xl font-semibold">
                Coupon Information
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Fill in the details below
                to create a new discount
                coupon.
              </p>

            </div>

          </div>

        </div>

        <div className="p-8">

          <CouponForm
            formData={formData}
            handleChange={handleChange}
            submitHandler={
              submitHandler
            }
            buttonText="Create Coupon"
          />

        </div>

      </div>

    </AdminLayout>
  );
};

export default AddCoupon;