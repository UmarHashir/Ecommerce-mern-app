const TopSellingProducts = ({
  products = [],
}) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 sm:p-6 border-b">

        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">
            Top Selling Products
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Best performing products
          </p>
        </div>

        <div className="self-start sm:self-auto bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full whitespace-nowrap">
          {products.length} Products
        </div>

      </div>

      {/* Body */}
      <div className="p-4 sm:p-6">

        {products.length === 0 ? (

          <div className="text-center py-10 sm:py-12">

            <div className="text-5xl mb-4">
              📦
            </div>

            <h3 className="text-lg font-semibold text-gray-700">
              No Sales Yet
            </h3>

            <p className="text-gray-500 mt-2">
              Top selling products will appear here.
            </p>

          </div>

        ) : (

          <div className="space-y-4">

            {products.map((product, index) => (

              <div
                key={product._id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl border hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
              >

                {/* Left */}
                <div className="flex items-center gap-4 flex-1 min-w-0">

                  {/* Rank */}
                  <div className="w-10 h-10 flex-shrink-0 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    #{index + 1}
                  </div>

                  {/* Image */}
                  <img
                    src={product.images?.[0]?.url}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover border flex-shrink-0"
                  />

                  {/* Product Info */}
                  <div className="min-w-0 flex-1">

                    <h3 className="font-semibold text-gray-800 break-words">
                      {product.name}
                    </h3>

                    <div className="flex flex-wrap gap-3 mt-2 text-sm">

                      <span className="text-gray-500">
                        Stock:
                        <span className="ml-1 font-semibold text-gray-800">
                          {product.stock}
                        </span>
                      </span>

                      <span className="text-green-600 font-semibold">
                        {product.sold} Sold
                      </span>

                    </div>

                  </div>

                </div>

                {/* Price */}
                <div className="sm:text-right">
                  <p className="text-xl font-bold text-blue-600">
                    ${product.price}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    Unit Price
                  </p>
                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default TopSellingProducts;