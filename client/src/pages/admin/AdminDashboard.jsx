import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { getDashboardStats } from "../../services/dashboardService";
import DashboardStatCard from "../../components/admin/DashboardStatCard";
import RevenueChart from "../../components/admin/RevenueChart";
import RevenueOrdersChart from "../../components/admin/charts/RevenueOrdersChart";
import OrderStatusPieChart from "../../components/admin/charts/OrderStatusPieChart";
import TopSellingProducts from "../../components/admin/TopSellingProducts";
const AdminDashboard = () => {
  const [stats, setStats] = useState({
  totalProducts: 0,
  totalUsers: 0,
  totalOrders: 0,
  totalRevenue: 0,

  monthlyRevenue: 0,
  monthlyOrders: 0,
  newUsers: 0,
  averageOrderValue: 0,
});
  const [recentOrders, setRecentOrders] =
    useState([]);

  const [lowStockProducts, setLowStockProducts] =
    useState([]);

    const [monthlyAnalytics, setMonthlyAnalytics] =
  useState([]);

  const [
  orderStatusAnalytics,
  setOrderStatusAnalytics,
] = useState([]);

const [monthlyRevenue, setMonthlyRevenue] =
  useState([]);

const [
  topSellingProducts,
  setTopSellingProducts,
] = useState([]);


  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const { data } =
        await getDashboardStats();
   //   console.log(data);
      setStats(data.stats);
      setRecentOrders(data.recentOrders);
      setLowStockProducts(
        data.lowStockProducts
      );
      setMonthlyAnalytics(
  data.monthlyAnalytics
);

setOrderStatusAnalytics(
  data.orderStatusAnalytics
);

setTopSellingProducts(
  data.topSellingProducts
);

setMonthlyRevenue(data.monthlyRevenue);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <AdminLayout>

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between mb-8">

  <div>

    <h1 className="text-3xl sm:text-4xl font-bold">
      Dashboard
    </h1>

    <p className="text-sm sm:text-base text-gray-500 mt-2">
      Welcome back! Here's an overview of your store performance.
    </p>

  </div>

  <div className="self-start lg:self-auto bg-blue-50 text-blue-700 px-4 py-2 sm:px-5 sm:py-3 rounded-xl font-semibold">

    📈 Live Analytics

  </div>

</div>

      {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"> */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

  <DashboardStatCard
    title="Total Revenue"
    value={`$${stats.totalRevenue}`}
  />

  <DashboardStatCard
    title="Total Orders"
    value={stats.totalOrders}
  />

  <DashboardStatCard
    title="Total Products"
    value={stats.totalProducts}
  />

  <DashboardStatCard
    title="Total Users"
    value={stats.totalUsers}
  />

  <DashboardStatCard
    title="Revenue This Month"
    value={`$${stats.monthlyRevenue}`}
  />

  <DashboardStatCard
    title="Orders This Month"
    value={stats.monthlyOrders}
  />

  <DashboardStatCard
    title="New Users"
    value={stats.newUsers}
  />

  <DashboardStatCard
    title="Average Order"
    value={`$${stats.averageOrderValue}`}
  />

</div>

<div className="mt-8 overflow-hidden">
  <RevenueOrdersChart
    data={stats.monthlyAnalytics}
  />
</div>

<div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

<OrderStatusPieChart
  data={stats.orderStatusAnalytics || []}
/>
  

  {/* Next widget goes here */}

<TopSellingProducts
  products={stats.topSellingProducts || []}
/>

</div>

      {/* </div> */}
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

  <div className="bg-white rounded-2xl shadow p-4 sm:p-6">

    <h2 className="rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-5 text-lg sm:text-xl font-bold mb-5 text-gray-800">
  Recent Orders
</h2>

    <div className="space-y-4">

      {recentOrders.length === 0 ? (
        <p className="text-gray-500">
          No orders found.
        </p>
      ) : (
        recentOrders.map((order) => (
          <div
            key={order._id}
           className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl p-4 hover:bg-gray-50 transition"
          >
            <div>
              <p className="font-semibold break-words">
                {order.user?.name}
              </p>

              <p className="text-sm text-gray-500">
                {new Date(
order.createdAt
).toLocaleDateString("en-US",{
month:"short",
day:"numeric",
year:"numeric",
})}
              </p>
            </div>

            <div className="sm:text-right">
              <p className="font-semibold">
                ${order.totalPrice}
              </p>

              <span
                className={`inline-block mt-1 text-xs px-3 py-1 rounded-full font-semibold ${
order.orderStatus==="Delivered"
?"bg-green-100 text-green-700"
:order.orderStatus==="Shipped"
?"bg-blue-100 text-blue-700"
:order.orderStatus==="Processing"
?"bg-yellow-100 text-yellow-700"
:"bg-red-100 text-red-700"
}`}
              >
                {order.orderStatus}
              </span>
            </div>

          </div>
        ))
      )}

    </div>

  </div>
    <div className="bg-white rounded-xl shadow p-4 sm:p-6">

  <h2 className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-md p-4 sm:p-6 text-lg sm:text-xl font-bold mb-5 text-gray-800">
    Low Stock Products
  </h2>

  <div className="space-y-4">

    {lowStockProducts.length === 0 ? (
      <p className="text-gray-500">
        No low stock products.
      </p>
    ) : (
      lowStockProducts.map((product) => (
        <div
          key={product._id}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl p-4 hover:bg-red-50 transition"
        >
          <div className="flex-1 min-w-0">
            <p className="font-medium break-words">
              {product.name}
            </p>
          </div>

          <span className="w-fit bg-red-50 text-red-700 font-semibold px-3 py-1 rounded-full whitespace-nowrap">
            {product.stock} left
          </span>
        </div>
      ))
    )}

  </div>

</div>

</div>

    </AdminLayout>
    
  );
};

export default AdminDashboard;