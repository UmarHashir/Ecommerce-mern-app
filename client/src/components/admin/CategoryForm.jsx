import { FaFolderOpen, FaSave } from "react-icons/fa";

const CategoryForm = ({
  formData,
  handleChange,
  submitHandler,
  buttonText,
}) => {
  return (
    <form
      onSubmit={submitHandler}
      className="space-y-8"
    >
      {/* Category Name */}

      <div>

        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Category Name
        </label>

        <div className="relative">

          <FaFolderOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter category name"
            required
            className="
              w-full
              pl-12
              pr-4
              py-3
              border
              rounded-xl
              outline-none
              transition
              focus:ring-2
              focus:ring-blue-500
              focus:border-blue-500
            "
          />

        </div>

        <p className="text-sm text-gray-500 mt-2">
          Example: Electronics, Fashion, Shoes
        </p>

      </div>

      {/* Submit Button */}

      <div className="flex justify-end">

        <button
          type="submit"
          className="
            flex
            items-center
            gap-2
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-6
            py-3
            rounded-xl
            font-semibold
            transition
            shadow-sm
            hover:shadow-lg
          "
        >
          <FaSave />

          {buttonText}

        </button>

      </div>

    </form>
  );
};

export default CategoryForm;