import React from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Sidebar = () => {
  const { t } = useTranslation();

  return (
    <div className="sidebar">
      <NavLink to="/admin">{t("adminLayout.navDashboard")}</NavLink>
      <NavLink to="/admin/products">{t("adminLayout.navInventory")}</NavLink>
      <NavLink to="/admin/add">{t("common.addProduct")}</NavLink>
      <NavLink to="/admin/stats">{t("adminDashboard.dynamicsTitle")}</NavLink>
      <NavLink to="/admin/settings">Settings</NavLink>
    </div>
  );
};

export default Sidebar;
