import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
  Link,
} from "react-router-dom";

import {
  FaArrowLeft,
  FaTags,
} from "react-icons/fa";

import { toast } from "react-hot-toast";

import AdminLayout from "../../components/admin/AdminLayout";
import CouponForm from "../../components/admin/CouponForm";

import {
  getCouponById,
  updateCoupon,
} from "../../services/couponService";

const EditCoupon = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(true);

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

  useEffect(() => {
    fetchCoupon();
  }, []);

  const fetchCoupon = async () => {
    try {
      setLoading(true);

      const { data } =
        await getCouponById(id);

      const coupon = data.coupon;

      setFormData({
        code: coupon.code,
        discountType:
          coupon.discountType,
        discountValue:
          coupon.discountValue,
        minimumOrder:
          coupon.minimumOrder,
        usageLimit:
          coupon.usageLimit,
        expiresAt:
          coupon.expiresAt.substring(
            0,
            10
          ),
        isActive:
          coupon.isActive,
      });
    } catch (error) {
      toast.error(
        "Failed to load coupon"
      );
    } finally {
      setLoading(false);
    }
  };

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
      await updateCoupon(
        id,
        formData
      );

      toast.success(
        "Coupon updated successfully"
      );

      navigate("/admin/coupons");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Update failed"
      );
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex justify-center items-center h-[60vh]">
          <div className="h-12 w-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>

      {/* Header */}

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5 mb-8">

        <div className="flex items-center gap-4">

          <div className="w-16 h-16 rounded-2xl bg-yellow-100 text-yellow-600 flex items-center justify-center text-3xl">
            <FaTags />
          </div>

          <div>

            <h1 className="text-3xl font-bold">
              Edit Coupon
            </h1>

            <p className="text-gray-500 mt-2">
              Update discount details,
              expiration date and coupon
              settings.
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

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">

        <div className="border-b px-8 py-6">

          <h2 className="text-xl font-semibold">
            Coupon Information
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Modify the coupon details
            below. Changes will be
            applied immediately after
            saving.
          </p>

        </div>

        <div className="p-8">

          <CouponForm
            formData={formData}
            handleChange={handleChange}
            submitHandler={
              submitHandler
            }
            buttonText="Update Coupon"
          />

        </div>

      </div>

    </AdminLayout>
  );
};

export default EditCoupon;