// src/routes/AdminRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminLogin from "../pages/admin/AdminLogin";
import AdminDashboard from "../pages/admin/DashboardPage";
import AddTour from "../pages/admin/AddTour";
import BookingList from "../pages/admin/BookingsListPage";
import AdminLayout from "../layouts/AdminLayout";
import Feedback from "../pages/admin/FeedbackPage";
import "../index.css";
import ToursPage from "../pages/admin/ToursPage";
import UserList from "../pages/admin/UserList";

export default function AdminRoutes() {
  return (
    <>
      <Routes>
        <Route path="/" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<UserList />} />
          <Route path="feedback" element={<Feedback />} />
          <Route path="bookings" element={<BookingList />} />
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
