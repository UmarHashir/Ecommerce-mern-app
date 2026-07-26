import {
  FaDollarSign,
  FaShoppingCart,
  FaBoxOpen,
  FaUsers,
  FaChartLine,
  FaClipboardList,
  FaUserPlus,
  FaCoins,
  FaListAlt,
} from "react-icons/fa";

const DashboardStatCard = ({
  title,
  value,
  subtitle,
}) => {
  const getConfig = () => {
    switch (title) {
      case "Total Revenue":
        return {
          icon: <FaDollarSign />,
          color: "text-green-600",
          bg: "bg-green-100",
          border: "border-green-500",
        };


      case "Total Orders":
        return {
          icon: <FaShoppingCart />,
          color: "text-blue-600",
          bg: "bg-blue-100",
          border: "border-blue-500",
        };

      case "Total Products":
        return {
          icon: <FaBoxOpen />,
          color: "text-orange-600",
          bg: "bg-orange-100",
          border: "border-orange-500",
        };

      case "Total Users":
        return {
          icon: <FaUsers />,
          color: "text-purple-600",
          bg: "bg-purple-100",
          border: "border-purple-500",
        };

      case "Revenue This Month":
        return {
          icon: <FaChartLine />,
          color: "text-emerald-600",
          bg: "bg-emerald-100",
          border: "border-emerald-500",
        };

      case "Orders This Month":
        return {
          icon: <FaClipboardList />,
          color: "text-cyan-600",
          bg: "bg-cyan-100",
          border: "border-cyan-500",
        };

      case "New Users":
        return {
          icon: <FaUserPlus />,
          color: "text-pink-600",
          bg: "bg-pink-100",
          border: "border-pink-500",
        };

      case "Average Order":
        return {
          icon: <FaCoins />,
          color: "text-yellow-600",
          bg: "bg-yellow-100",
          border: "border-yellow-500",
        };

        case "Out of Stock":
  return {
    icon: <FaBoxOpen />,
    color: "text-red-600",
    bg: "bg-red-100",
    border: "border-red-500",
  };

case "Low Stock":
  return {
    icon: <FaBoxOpen />,
    color: "text-yellow-600",
    bg: "bg-yellow-100",
    border: "border-yellow-500",
  };

case "Total Inventory":
  return {
    icon: <FaBoxOpen />,
    color: "text-indigo-600",
    bg: "bg-indigo-100",
    border: "border-indigo-500",
  };
  case "Processing":
  return {
    icon: <FaClipboardList />,
    color: "text-yellow-600",
    bg: "bg-yellow-100",
    border: "border-yellow-500",
  };

case "Delivered":
  return {
    icon: <FaShoppingCart />,
    color: "text-green-600",
    bg: "bg-green-100",
    border: "border-green-500",
  };

case "Cancelled":
  return {
    icon: <FaShoppingCart />,
    color: "text-red-600",
    bg: "bg-red-100",
    border: "border-red-500",
  };
  case "Total Categories":
  return {
    icon: <FaListAlt />,
    color: "text-indigo-600",
    bg: "bg-indigo-100",
    border: "border-indigo-500",
  };
      default:
        return {
          icon: <FaChartLine />,
          color: "text-gray-600",
          bg: "bg-gray-100",
          border: "border-gray-300",
        };
    }
  };

  const config = getConfig();

  return (
    <div
      className={`
        bg-white
        rounded-2xl
        border-t-4
        ${config.border}
        shadow-sm
        hover:shadow-xl
        hover:-translate-y-1
        transition-all
        duration-300
        p-6
      `}
    >
      <div className="flex justify-between items-start">

        <div>

          <p className="text-sm text-gray-500 font-medium">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-3 text-gray-900">
            {value}
          </h2>

          {subtitle && (
            <p className="text-sm text-gray-400 mt-3">
              {subtitle}
            </p>
          )}

        </div>

        <div
          className={`
            w-14
            h-14
            rounded-xl
            flex
            items-center
            justify-center
            text-2xl
            ${config.bg}
            ${config.color}
          `}
        >
          {config.icon}
        </div>

      </div>
    </div>
  );
};

export default DashboardStatCard;