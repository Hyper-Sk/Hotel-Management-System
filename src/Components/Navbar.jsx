import { Menu, Bell } from "lucide-react";

const Navbar = ({ onMenuClick }) => {
  return (
    <header className="top-navbar">
      <button
        className="mobile-menu-btn"
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      <div>
        <h6 className="mb-0">Hotel Management</h6>
        <small className="text-muted">Manage your daily orders</small>
      </div>

      <div className="ms-auto d-flex align-items-center gap-3">
        {/* <button className="icon-btn" aria-label="Notifications">
          <Bell size={19} />
        </button> */}

        <div className="user-avatar">A</div>
      </div>
    </header>
  );
};

export default Navbar;