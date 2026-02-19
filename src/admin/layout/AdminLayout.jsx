import { useEffect, useMemo, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FiBarChart2,
  FiBox,
  FiLayers,
  FiMenu,
  FiMoon,
  FiShoppingCart,
  FiSun,
} from "react-icons/fi";
import AdminSidebar from "./AdminSidebar";
import { useAuth } from "../../context/AuthProvider";
import "../admin.css";

const normalizeLanguage = (language) => {
  const normalized = String(language || "ru").toLowerCase();

  if (normalized.startsWith("en")) {
    return "en";
  }

  if (normalized.startsWith("ky")) {
    return "ky";
  }

  return "ru";
};

const AdminLayout = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const [theme, setTheme] = useState(
    () => window.localStorage.getItem("admin-theme") || "light",
  );
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const navItems = useMemo(
    () => [
      { to: "/admin", label: t("adminLayout.navDashboard"), icon: FiBarChart2, end: true },
      { to: "/admin/inventory", label: t("adminLayout.navInventory"), icon: FiBox },
      { to: "/admin/orders", label: t("adminLayout.navOrders"), icon: FiShoppingCart },
      { to: "/admin/categories", label: t("adminLayout.navCategories"), icon: FiLayers },
    ],
    [t],
  );

  useEffect(() => {
    window.localStorage.setItem("admin-theme", theme);
  }, [theme]);

  const title = useMemo(() => {
    if (location.pathname === "/admin") {
      return t("adminLayout.navDashboard");
    }

    const selected = navItems.find(
      (item) =>
        location.pathname.startsWith(item.to + "/") || location.pathname === item.to,
    );

    return selected ? selected.label : t("adminLayout.titleDefault");
  }, [location.pathname, navItems, t]);

  const currentLanguage = normalizeLanguage(i18n.resolvedLanguage || i18n.language);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Admin logout error:", error);
    }
  };

  return (
    <div className="admin-shell" data-theme={theme}>
      <AdminSidebar
        navItems={navItems}
        isOpen={isSidebarOpen}
        onClose={() => setSidebarOpen(false)}
        managementLabel={t("adminLayout.managementPanel")}
        lastSyncLabel={t("adminLayout.lastSync")}
      />

      <div className="admin-body">
        <header className="admin-topbar">
          <div className="admin-title-wrap">
            <button
              type="button"
              className="admin-icon-button admin-mobile-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label={t("adminLayout.openMenu")}
            >
              <FiMenu size={18} />
            </button>
            <h1>{title}</h1>
            <p>{t("adminLayout.subtitle")}</p>
          </div>

          <div className="admin-topbar-actions">
            <span className="admin-role-badge">{t("adminLayout.roleAdmin")}</span>
            {currentUser?.email ? (
              <span className="admin-user-email" title={currentUser.email}>
                {currentUser.email}
              </span>
            ) : null}

            <select
              className="admin-select"
              value={currentLanguage}
              onChange={(event) => i18n.changeLanguage(event.target.value)}
              aria-label={t("common.language")}
              title={t("common.language")}
            >
              <option value="ru">{t("language.ru")}</option>
              <option value="en">{t("language.en")}</option>
              <option value="ky">{t("language.ky")}</option>
            </select>

            <button
              type="button"
              className="admin-icon-button"
              onClick={() =>
                setTheme((currentTheme) =>
                  currentTheme === "light" ? "dark" : "light",
                )
              }
              aria-label={t("adminLayout.toggleTheme")}
            >
              {theme === "light" ? <FiMoon size={18} /> : <FiSun size={18} />}
            </button>

            <NavLink to="/" className="admin-topbar-link">
              {t("adminLayout.backToStore")}
            </NavLink>

            <button
              type="button"
              className="admin-topbar-link admin-topbar-logout"
              onClick={handleLogout}
            >
              {t("adminLayout.logout")}
            </button>
          </div>
        </header>

        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
