import { FaSearch, FaTimes } from "react-icons/fa";

const SearchBar = ({
  keyword,
  setKeyword,
  setPage,
}) => {
  return (
    <div className="relative w-full">

      <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

      <input
        type="text"
        value={keyword}
        onChange={(e) =>
          setKeyword(e.target.value)
        }
        placeholder="Search products..."
        className="w-full border rounded-xl py-3 pl-11 pr-11 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {keyword && (
        <button
          type="button"
          onClick={() => {
  setKeyword("");
  setPage(1);
}}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition"
        >
          <FaTimes />
        </button>
      )}

    </div>
  );
};

export default SearchBar;