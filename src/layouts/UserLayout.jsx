import React from "react";
import Navbar from "@/components/user/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "@/components/user/Footer";

const UserLayout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default UserLayout;
