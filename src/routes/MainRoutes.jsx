import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Home from "../pages/home/Home";
import About from "../pages/about/About";
import Shop from "../pages/shop/Shop";
import DetailsProduct from "../pages/shop/DetailsProduct";
import Contact from "../pages/contact/Contact";
import Korzina from "../pages/korzina/Korzina";
import Favorites from "../pages/favorites/Favorites";
import User from "../pages/user/User";
import Profile from "../pages/profile/Profile";
import Skincare from "../skincarePro/skincare/Skincare";
import Makeup from "../makeupPro/makeup/Makeup";
import Haircare from "../haircarePro/haircare/Haircare";
import Layout from "../components/Layout";
import AdminLayout from "../admin/layout/AdminLayout";
import DashboardPage from "../admin/pages/DashboardPage";
import InventoryPage from "../admin/pages/InventoryPage";
import OrdersPage from "../admin/pages/OrdersPage";
import CategoriesPage from "../admin/pages/CategoriesPage";
import Checkout from "../pages/checkout/Checkout";
import { useAuth } from "../context/AuthProvider";

const AdminOnlyRoute = ({ children }) => {
  const { currentUser, user, loading } = useAuth();
  const activeUser = currentUser || user;

  if (loading) {
    return null;
  }

  if (!activeUser) {
    return (
      <Navigate
        to="/user"
        replace
        state={{ authMode: "login", redirectTo: "/admin" }}
      />
    );
  }

  return children;
};

const MainRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route
        path="/about"
        element={
          <Layout>
            <About />
          </Layout>
        }
      />
      <Route
        path="/shop"
        element={
          <Layout>
            <Shop />
          </Layout>
        }
      />
      <Route
        path="/shop/:productId"
        element={
          <Layout>
            <DetailsProduct />
          </Layout>
        }
      />
      <Route
        path="/contact"
        element={
          <Layout>
            <Contact />
          </Layout>
        }
      />
      <Route
        path="/korzina"
        element={
          <Layout>
            <Korzina />
          </Layout>
        }
      />
      <Route
        path="/favorites"
        element={
          <Layout>
            <Favorites />
          </Layout>
        }
      />
      <Route
        path="/user"
        element={
          <Layout>
            <User />
          </Layout>
        }
      />
      <Route
        path="/profile"
        element={
          <Layout>
            <Profile />
          </Layout>
        }
      />
      <Route
        path="/skincare"
        element={
          <Layout>
            <Skincare />
          </Layout>
        }
      />
      <Route
        path="/makeup"
        element={
          <Layout>
            <Makeup />
          </Layout>
        }
      />
      <Route
        path="/haircare"
        element={
          <Layout>
            <Haircare />
          </Layout>
        }
      />
      <Route
        path="/checkout"
        element={
          <Layout>
            <Checkout />
          </Layout>
        }
      />
      <Route
        path="/admin"
        element={
          <AdminOnlyRoute>
            <AdminLayout />
          </AdminOnlyRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="categories" element={<CategoriesPage />} />
      </Route>
    </Routes>
  );
};

export default MainRoutes;
