import {
  FaImage,
  FaBoxOpen,
  FaDollarSign,
  FaTags,
  FaWarehouse,
  FaStar,
  FaUpload,
  FaSave,
} from "react-icons/fa";

const ProductForm = ({
  formData,
  handleChange,
  categories,
  imagePreviews,
  uploadImagesHandler,
  submitHandler,
  buttonText,
}) => {
  return (
    <form
      onSubmit={submitHandler}
      className="space-y-8"
    >

      {/* Basic Information */}

      <div className="bg-white rounded-2xl border shadow-sm p-8">

        <div className="flex items-center gap-3 mb-6">

          <FaBoxOpen className="text-blue-600 text-xl" />

          <h2 className="text-2xl font-bold">
            Product Information
          </h2>

        </div>

        <div className="space-y-6">

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Product Name"
            className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <textarea
            rows={6}
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Product Description"
            className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          />

        </div>

      </div>

      {/* Pricing */}

      <div className="bg-white rounded-2xl border shadow-sm p-8">

        <div className="flex items-center gap-3 mb-6">

          <FaDollarSign className="text-green-600 text-xl" />

          <h2 className="text-2xl font-bold">
            Pricing & Inventory
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
            className="border rounded-xl p-4"
          />

          <input
            type="number"
            name="discountPrice"
            value={formData.discountPrice}
            onChange={handleChange}
            placeholder="Discount Price"
            className="border rounded-xl p-4"
          />

          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="Stock Quantity"
            className="border rounded-xl p-4"
          />

          <input
            type="text"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            placeholder="Brand Name"
            className="border rounded-xl p-4"
          />

        </div>

      </div>

      {/* Category */}

      <div className="bg-white rounded-2xl border shadow-sm p-8">

        <div className="flex items-center gap-3 mb-6">

          <FaTags className="text-orange-600 text-xl" />

          <h2 className="text-2xl font-bold">
            Category
          </h2>

        </div>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border rounded-xl p-4"
        >
          <option value="">
            Select Category
          </option>

          {categories.map((category) => (

            <option
              key={category._id}
              value={category._id}
            >
              {category.name}
            </option>

          ))}

        </select>

      </div>

      {/* Product Flags */}

      <div className="bg-white rounded-2xl border shadow-sm p-8">

        <div className="flex items-center gap-3 mb-6">

          <FaStar className="text-yellow-500 text-xl" />

          <h2 className="text-2xl font-bold">
            Product Visibility
          </h2>

        </div>

        <div className="flex flex-wrap gap-8">

          <label className="flex items-center gap-3 cursor-pointer">

            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
            />

            Featured Product

          </label>

          <label className="flex items-center gap-3 cursor-pointer">

            <input
              type="checkbox"
              name="bestSeller"
              checked={formData.bestSeller}
              onChange={handleChange}
            />

            Best Seller

          </label>

        </div>

      </div>

      {/* Images */}

      <div className="bg-white rounded-2xl border shadow-sm p-8">

        <div className="flex items-center gap-3 mb-6">

          <FaImage className="text-pink-600 text-xl" />

          <h2 className="text-2xl font-bold">
            Product Images
          </h2>

        </div>

        <label className="border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition">

          <FaUpload className="text-5xl text-gray-400 mb-4" />

          <p className="font-semibold">
            Click to Upload Images
          </p>

          <p className="text-sm text-gray-500 mt-2">
            JPG, PNG, WEBP
          </p>

          <input
            type="file"
            multiple
            onChange={uploadImagesHandler}
            className="hidden"
          />

        </label>

        {imagePreviews.length > 0 && (

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5 mt-8">

            {imagePreviews.map((image, index) => (

              <div
                key={index}
                className="relative"
              >

                <img
                  src={image}
                  alt=""
                  className="w-full h-32 rounded-xl object-cover border"
                />

              </div>

            ))}

          </div>

        )}

      </div>

      {/* Submit */}

      <div className="sticky bottom-0 bg-white rounded-2xl border shadow-lg p-6">

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3"
        >

          <FaSave />

          {buttonText}

        </button>

      </div>

    </form>
  );
};

export default ProductForm;