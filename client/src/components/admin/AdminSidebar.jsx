import { useState } from "react";

import { NavLink, Link } from "react-router-dom";

import {
  FaTachometerAlt,
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaTags,
  FaStore,
  FaArrowLeft,
  FaListAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const AdminSidebar = () => {
  const [open, setOpen] = useState(false);
  const links = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: <FaTachometerAlt />,
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: <FaBoxOpen />,
  },
  {
    name: "Categories",
    path: "/admin/categories",
    icon: <FaListAlt />,
  },
  {
    name: "Orders",
    path: "/admin/orders",
    icon: <FaShoppingCart />,
  },
  {
    name: "Users",
    path: "/admin/users",
    icon: <FaUsers />,
  },
  {
    name: "Coupons",
    path: "/admin/coupons",
    icon: <FaTags />,
  },
];

  return (
    <>
    {open && (
  <div
    onClick={() => setOpen(false)}
    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
  />
)}
<button
  onClick={() => setOpen(true)}
  className="fixed top-5 left-5 z-50 lg:hidden bg-slate-900 text-white p-3 rounded-xl shadow-lg"
>
  <FaBars />
</button>

    <aside
  className={`
    fixed top-0 left-0 z-50
    h-screen w-72
    bg-slate-900 text-white
    flex flex-col shadow-2xl
    transform transition-transform duration-300
    ${
      open
        ? "translate-x-0"
        : "-translate-x-full"
    }
    lg:translate-x-0
  `}
>

      {/* Back To Store */}

<div className="border-b border-slate-700 p-4">

  <Link
    to="/"
     onClick={() => setOpen(false)}
    className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white transition"
  >

    <FaArrowLeft className="text-sm" />

    <span className="font-medium">
      Back to Store
    </span>

  </Link>

</div>

{/* Logo */}

<div className="h-20 flex items-center justify-center border-b border-slate-700">

  <div className="flex items-center gap-3">

    <div className="bg-blue-600 w-11 h-11 rounded-xl flex items-center justify-center text-xl">
      <FaStore />
    </div>

    <div>

      <h2 className="font-bold text-xl">
        Cartify
      </h2>

      <p className="text-xs text-slate-400">
        Admin Dashboard
      </p>

    </div>

  </div>

</div>

      {/* Menu */}

      <nav className="flex-1 p-5 space-y-2 overflow-y-auto">

        {links.map((link) => (

          <NavLink
            key={link.path}
            to={link.path}
            onClick={()=> setOpen(false)}
            end={link.path === "/admin"}
            className={({ isActive }) =>
              `flex items-center gap-4 px-5 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 shadow-lg"
                  : "hover:bg-slate-800"
              }`
            }
          >

            <span className="text-lg">
              {link.icon}
            </span>

            <span className="font-medium">
              {link.name}
            </span>

          </NavLink>

        ))}

      </nav>

      {/* Footer */}

      <div className="border-t border-slate-700 p-5">

        <p className="text-sm text-slate-400 text-center">
          Cartify Admin v1.0
        </p>

      </div>

    </aside>
    </>
  );
};

export default AdminSidebar;