const TopSellingProducts = ({
  products = [],
}) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b">

        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Top Selling Products
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Best performing products
          </p>
        </div>

        <div className="bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full">
          {products.length} Products
        </div>

      </div>

      {/* Body */}

      <div className="p-6">

        {products.length === 0 ? (

          <div className="text-center py-12">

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

          <div className="space-y-5">

            {products.map((product, index) => (

              <div
                key={product._id}
                className="flex items-center gap-5 p-4 rounded-xl border hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
              >

                {/* Rank */}

                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  #{index + 1}
                </div>

                {/* Image */}

                <img
                  src={product.images?.[0]?.url}
                  alt={product.name}
                  className="w-16 h-16 rounded-xl object-cover border"
                />

                {/* Product Info */}

                <div className="flex-1">

                  <h3 className="font-semibold text-gray-800">
                    {product.name}
                  </h3>

                  <div className="flex gap-5 mt-2 text-sm">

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

                {/* Price */}

                <div className="text-right">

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