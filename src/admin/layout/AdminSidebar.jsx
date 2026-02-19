import { NavLink } from "react-router-dom";

const AdminSidebar = ({
  navItems,
  isOpen,
  onClose,
  managementLabel,
  lastSyncLabel,
}) => {
  return (
    <>
      <div
        className={`admin-sidebar-backdrop ${isOpen ? "is-visible" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`admin-sidebar ${isOpen ? "is-open" : ""}`}>
        <div className="admin-brand">
          <div className="admin-brand-mark" />
          <div className="admin-brand-copy">
            <strong>CMS Commerce</strong>
            <span>{managementLabel}</span>
          </div>
        </div>

        <nav className="admin-sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? "is-active" : ""}`
              }
              end={item.end}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-footer">{lastSyncLabel}</div>
      </aside>
    </>
  );
};

export default AdminSidebar;
