import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { IoLogOutOutline } from "react-icons/io5";
import { FaCoins } from "react-icons/fa";

const Navbar = ({ user, onLogout, onToggleSidebar, sidebarOpen }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-4 md:px-8 border-b border-border bg-bg/80 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-lg hover:bg-surface text-text-secondary hover:text-text transition-colors"
          id="sidebar-toggle"
        >
          {sidebarOpen ? <HiOutlineX size={22} /> : <HiOutlineMenu size={22} />}
        </button>
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/20">
            <FaCoins className="text-white" size={18} />
          </div>
          <span className="text-xl font-bold gradient-text hidden sm:block">CoinCounter</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-semibold text-sm shadow-lg">
            {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-text leading-tight">{user?.fullName || "User"}</p>
            <p className="text-xs text-text-muted leading-tight">{user?.email || ""}</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="p-2 rounded-lg hover:bg-expense-light text-text-secondary hover:text-expense transition-all duration-200"
          title="Logout"
          id="logout-btn"
        >
          <IoLogOutOutline size={22} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
