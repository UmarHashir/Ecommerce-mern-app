import { FaArrowLeft } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

const MobileBackButton = () => {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === "/") return null;
  if (location.pathname === "/shop") return null;
  if (location.pathname === "/admin") return null;
  if (location.pathname === "/login") return null;
  if (location.pathname === "/register") return null;

  return (
    <button
      onClick={() => navigate(-1)}
      className="fixed bottom-5 left-5 z-[9999] lg:hidden w-12 h-12 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center"
    >
      <FaArrowLeft />
    </button>
  );
};

export default MobileBackButton;