// src/routes/AdminRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminAuthPage from "../pages/admin/AdminAuthPage";
import AddTour from "../pages/admin/AddTour";
import BookingList from "../pages/admin/BookingsListPage";
import AdminLayout from "../layouts/AdminLayout";
import AdminPrivateRoute from "../components/admin/AdminPrivateRoute";
import AdminPublicRoute from "../components/admin/AdminPublicRoute";
import Feedback from "../pages/admin/FeedbackList";
import ToursPage from "../pages/admin/ToursPage";
import UserList from "../pages/admin/UserList";
import Dashboard from "../pages/admin/Dashboard";
import Finance from "../pages/admin/Finance";

export default function AdminRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<AdminPublicRoute><AdminAuthPage /></AdminPublicRoute>} />
      <Route element={<AdminPrivateRoute />}>
        <Route path="/" element={<AdminLayout />}>
        <Route index element={<Dashboard />} /> {/* <-- This shows dashboard at /admin */}
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="finance" element={<Finance />} />
        <Route path="users" element={<UserList />} />
        <Route path="feedback" element={<Feedback />} />
        <Route path="bookings" element={<BookingList />} />
        <Route path="tours" element={<ToursPage />} />
        <Route path="tours/add-tour" element={<AddTour />} />
        <Route path="tours/category/:catId" element={<ToursPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
