import React from "react";
import { Route, Routes } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import Dashboard from "../pages/user/dashboard/Dashboard";
import Products from "../pages/admin/Products";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;
