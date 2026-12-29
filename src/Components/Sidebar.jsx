import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Hotel,
  Utensils,
  ClipboardList,
  History,
  Settings,
} from "lucide-react";

import logo from '../assets/menu.png'

const Sidebar = ({ closeSidebar }) => {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Hotels", path: "/hotels", icon: Hotel },
    { name: "Dishes", path: "/dishes", icon: Utensils },
    { name: "Create Order", path: "/create-order", icon: ClipboardList },
    { name: "Order History", path: "/history", icon: History },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <img src={logo} alt="Logo" style={{width:"100%"}} />
        </div>
        <div>
          <h5>Hotel Orders</h5>
          <small>Management System</small>
        </div>
      </div>

      <div className="sidebar-label">MAIN MENU</div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
              onClick={closeSidebar}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className="sidebar-link">
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;