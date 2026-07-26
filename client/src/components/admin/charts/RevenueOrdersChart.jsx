import {
  ResponsiveContainer,
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Line,
  Bar,
  Area,
} from "recharts";

const RevenueOrdersChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-3xl border shadow-lg p-8">
        <h2 className="text-2xl font-bold">
          Revenue Analytics
        </h2>

        <p className="text-gray-500 mt-2">
          No analytics available.
        </p>

        <div className="h-[420px] flex items-center justify-center text-gray-400">
          No Data
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">

      <div className="mb-8">

        <h2 className="text-2xl font-bold">
          Revenue Analytics
        </h2>

        <p className="text-gray-500 mt-2">
          Monthly Revenue & Orders
        </p>

      </div>

      <ResponsiveContainer
        width="100%"
        height={430}
      >

        <ComposedChart data={data}>

          <defs>

            <linearGradient
              id="areaRevenue"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >

              <stop
                offset="0%"
                stopColor="#2563eb"
                stopOpacity={0.45}
              />

              <stop
                offset="100%"
                stopColor="#2563eb"
                stopOpacity={0}
              />

            </linearGradient>

            <linearGradient
              id="ordersGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >

              <stop
                offset="0%"
                stopColor="#60a5fa"
              />

              <stop
                offset="100%"
                stopColor="#2563eb"
              />

            </linearGradient>

          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#edf2f7"
          />

          <XAxis
            dataKey="month"
            tick={{ fontSize: 13 }}
          />

          <YAxis
            tickFormatter={(value) =>
              `$${value}`
            }
          />

          <Tooltip
            cursor={{
              stroke: "#2563eb",
              strokeWidth: 1,
            }}
            formatter={(value, name) => {
              if (name === "Revenue")
                return [
                  `$${Number(value).toLocaleString()}`,
                  "Revenue",
                ];

              return [value, "Orders"];
            }}
            contentStyle={{
              borderRadius: 16,
              border: "none",
              boxShadow:
                "0 12px 35px rgba(0,0,0,.15)",
            }}
          />

          <Legend />

          <Bar
            dataKey="orders"
            name="Orders"
            fill="url(#ordersGradient)"
            radius={[10, 10, 0, 0]}
            barSize={24}
          />

          <Area
            type="natural"
            dataKey="revenue"
            fill="url(#areaRevenue)"
            stroke="none"
          />

          <Line
            type="natural"
            dataKey="revenue"
            name="Revenue"
            stroke="#2563eb"
            strokeWidth={4}
            dot={{
              r: 5,
              fill: "#fff",
              stroke: "#2563eb",
              strokeWidth: 3,
            }}
            activeDot={{
              r: 8,
            }}
            animationDuration={1800}
          />

        </ComposedChart>

      </ResponsiveContainer>

    </div>
  );
};

export default RevenueOrdersChart;