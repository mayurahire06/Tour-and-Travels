// src/routes/AdminRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminLogin from "../pages/admin/AdminLogin";
import AdminDashboard from "../pages/admin/DashboardPage";
import AddTour from "../pages/admin/AddTour";
import ViewBookings from "../pages/admin/BookingsPage";
import AdminLayout from "../layouts/AdminLayout";
import Users from "../pages/admin/UsersPage";
import Feedback from "../pages/admin/FeedbackPage";
import "../index.css";
import ToursPage from "../pages/admin/ToursPage";

export default function AdminRoutes() {
  return (
    <>
      <Routes>
        <Route path="/" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          {/* <Route path="login" element={<AdminLogin />} /> */}
          <Route path="users" element={<Users />} />
          <Route path="feedback" element={<Feedback />} />
          <Route path="bookings" element={<ViewBookings />} />
          <Route path="tours" element={<ToursPage />}/>
          <Route path="tours/add-tour" element={<AddTour />} /> {/* Later we'll change */}
          {/* This is Path Params*/}
          <Route path="tours/category/:catId" element={<ToursPage />} /> {/* New Route for category filtering */}
        </Route>
        <Route path="/login" element={<AdminLogin />} />
      </Routes>
    </>
  );
}
