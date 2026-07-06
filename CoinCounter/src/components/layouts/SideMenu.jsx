import { NavLink } from "react-router-dom";
import { LuLayoutDashboard } from "react-icons/lu";
import { IoWalletOutline } from "react-icons/io5";
import { TbPigMoney } from "react-icons/tb";

const MENU_ITEMS = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: <LuLayoutDashboard size={20} />,
  },
  {
    label: "Income",
    path: "/income",
    icon: <IoWalletOutline size={20} />,
  },
  {
    label: "Expense",
    path: "/expense",
    icon: <TbPigMoney size={20} />,
  },
];

const SideMenu = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 bottom-0 w-64 z-40 border-r border-border bg-bg transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full py-6 px-4">
          <div className="space-y-1">
            {MENU_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                    isActive
                      ? "bg-primary/10 text-primary border border-primary/20 shadow-sm shadow-primary/5"
                      : "text-text-secondary hover:text-text hover:bg-surface"
                  }`
                }
                id={`nav-${item.label.toLowerCase()}`}
              >
                <span className="group-hover:scale-110 transition-transform duration-200">
                  {item.icon}
                </span>
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="mt-auto">
            <div className="glass-card rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-income animate-pulse-slow" />
                <span className="text-xs text-text-secondary">Mock Mode</span>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">
                Using local storage. Connect backend for full features.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SideMenu;
