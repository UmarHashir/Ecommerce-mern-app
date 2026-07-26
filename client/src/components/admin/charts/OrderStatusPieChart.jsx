import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#f59e0b", // Processing
  "#3b82f6", // Shipped
  "#22c55e", // Delivered
  "#ef4444", // Cancelled
];

const OrderStatusPieChart = ({ data = [] }) => {
  const totalOrders = data.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">

        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Order Status
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Distribution of all customer orders
          </p>
        </div>

        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl">
          <p className="text-xs uppercase font-medium">
            Total
          </p>

          <p className="text-lg font-bold">
            {totalOrders}
          </p>
        </div>

      </div>

      {data.length === 0 ? (
        <div className="h-[350px] flex items-center justify-center text-gray-400">
          No order data available
        </div>
      ) : (
        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={65}
              outerRadius={110}
              paddingAngle={4}
              label={({ percent }) =>
                `${(percent * 100).toFixed(0)}%`
              }
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[index % COLORS.length]
                  }
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value) => [
                `${value} Orders`,
                "Count",
              ]}
            />

            <Legend
              verticalAlign="bottom"
              iconType="circle"
              wrapperStyle={{
                paddingTop: 20,
              }}
            />

          </PieChart>
        </ResponsiveContainer>
      )}

    </div>
  );
};

export default OrderStatusPieChart;