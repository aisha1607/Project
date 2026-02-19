import React from "react";
import Header from "./header/Header";
import Footer from "./footer/Footer";
// import MainRoutes from "../routes/MainRoutes";

const Layout = ({ children }) => {
  return (
    <div>
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
