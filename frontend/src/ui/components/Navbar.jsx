import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const Navbar = () => {
  const { handleLogOut } = useAuth();
  const navigate = useNavigate();

const handleLogoutClick = async () => {
  await handleLogOut();
  navigate("/login"); 
};
  return (
    <div className="flex justify-between items-center 
    bg-[#b1a889] px-8 py-4 
    border-b border-[#AEB784] 
    shadow-[0_10px_40px_-15px_rgba(0,0,0,0.4)]">
      
      <h1 className="text-xl font-semibold text-[#41431B] tracking-wide">
        Task Manager
      </h1>

      <button
        onClick={handleLogoutClick}
        className="px-5 py-2 rounded-xl 
        bg-[#41431B] text-white font-medium 
        hover:bg-[#2f3112] 
        transition duration-300"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;