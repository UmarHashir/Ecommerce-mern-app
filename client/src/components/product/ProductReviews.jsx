import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-hot-toast";
import {
  FaStar,
  FaRegCommentDots,
  FaPaperPlane,
} from "react-icons/fa";

import { createReview } from "../../services/productService";
import StarRating from "./StarRating";
import ReviewCard from "./ReviewCard";

const ProductReviews = ({
  product,
  refreshProduct,
}) => {
  const [rating, setRating] =
    useState(5);

  const [comment, setComment] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const { user, isAuthenticated } = useAuth();

  const alreadyReviewed =
    isAuthenticated &&
    product.reviews.some(
      (review) =>
        review.user?.toString() ===
        user?._id?.toString()
    );

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      return toast.error(
        "Please log in to write a review."
      );
    }

    if (!comment.trim()) {
      return toast.error(
        "Please write your review."
      );
    }

    if (!rating || rating < 1) {
      return toast.error(
        "Please select a star rating."
      );
    }

    try {
      setLoading(true);

      await createReview(product._id, {
        rating,
        comment,
      });

      toast.success(
        "Review submitted successfully"
      );

      setComment("");
      setRating(5);

      refreshProduct();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to submit review"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mt-16">

      {/* Heading */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>

          <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">

            <FaRegCommentDots className="text-blue-600" />

            Customer Reviews

          </h2>

          <p className="text-gray-500 mt-2">
            Share your experience with this
            product.
          </p>

        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-3">

          <p className="text-sm text-gray-500">
            Total Reviews
          </p>

          <p className="text-2xl font-bold text-blue-600">
            {product.reviews.length}
          </p>

        </div>

      </div>

      {/* Review Form */}

      {!isAuthenticated ? (

        <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-8 mb-10 text-center">

          <h3 className="text-xl font-semibold mb-3">
            Write a Review
          </h3>

          <p className="text-gray-500 mb-6">
            Log in to write a review and share
            your experience with this product.
          </p>

          <Link
            to="/login"
            className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold transition shadow-md hover:shadow-lg"
          >
            Log in to write a review
          </Link>

        </div>

      ) : alreadyReviewed ? (

        <div className="bg-blue-50 border border-blue-200 rounded-3xl p-8 mb-10 text-center">

          <h3 className="text-xl font-semibold mb-2">
            Thanks for your review
          </h3>

          <p className="text-gray-600">
            You have already reviewed this
            product. You can edit or delete your
            review below.
          </p>

        </div>

      ) : (

      <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-8 mb-10">

        <h3 className="text-xl font-semibold mb-6">
          Write a Review
        </h3>

        <form
          onSubmit={submitHandler}
          className="space-y-6"
        >

          <div>

            <label className="block font-semibold text-gray-700 mb-3">
              Your Rating
            </label>

            <StarRating
              rating={rating}
              setRating={setRating}
            />

          </div>

          <div>

            <label className="block font-semibold text-gray-700 mb-3">
              Your Review
            </label>

            <textarea
              rows={5}
              value={comment}
              onChange={(e) =>
                setComment(e.target.value)
              }
              placeholder="Tell other customers what you liked or disliked about this product..."
              className="
                w-full
                rounded-2xl
                border
                border-gray-300
                p-4
                resize-none
                outline-none
                transition
                focus:border-blue-500
                focus:ring-4
                focus:ring-blue-100
              "
            />

          </div>

          <button
            type="submit"
            disabled={
              loading || !comment.trim()
            }
            className="
              inline-flex
              items-center
              gap-3
              bg-blue-600
              hover:bg-blue-700
              disabled:bg-gray-400
              disabled:cursor-not-allowed
              text-white
              px-7
              py-3
              rounded-xl
              font-semibold
              transition
              shadow-md
              hover:shadow-lg
            "
          >

            <FaPaperPlane />

            {loading
              ? "Submitting..."
              : "Submit Review"}

          </button>

        </form>

      </div>

      )}

      {/* Reviews */}

      {product.reviews.length === 0 ? (

        <div className="bg-gray-50 border border-dashed border-gray-300 rounded-3xl py-14 text-center">

          <FaStar className="mx-auto text-5xl text-yellow-400 mb-4" />

          <h3 className="text-xl font-semibold">
            No Reviews Yet
          </h3>

          <p className="text-gray-500 mt-2">
            Be the first customer to review
            this product.
          </p>

        </div>

      ) : (

        <div>

          <h3 className="text-xl font-bold mb-6">
            Customer Feedback
          </h3>

          <div className="space-y-6">

            {product.reviews.map((review) => (
              <ReviewCard
                key={review._id}
                review={review}
                productId={product._id}
                refreshProduct={refreshProduct}
              />
            ))}

          </div>

        </div>

      )}

    </section>
  );
};

export default ProductReviews;