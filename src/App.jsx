import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import AdminRoutes from "./routes/AdminRoutes";
import HomePage from "./pages/user/HomePage";
import TourDetailsPage from "./pages/user/TourDetailsPage";
import MyToursPage from "./pages/user/MyToursPage";
import PrivateRoute from "./components/user/PrivateRoute";
import UserPublicRoute from "./components/user/UserPublicRoute";
import ProfilePage from "./pages/user/ProfilePage";
import AuthPage from "./pages/user/AuthPage";
import Logout from "./components/user/Logout";
import BookingPage from "./pages/user/BookingPage";
import TicketPage from "./pages/user/TicketPage";
import Feedback from "./components/user/Feedback";
import UserLayout from "./layouts/UserLayout";
import ForgotPassword from "./pages/user/ForgotPassword";
import ResetPassword from "./pages/user/ResetPassword";

function App() {
  return (
    <Router>
      <Routes>
        {/* User Layout for user pages */}
        <Route element={<UserLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:catId" element={<HomePage />} />
          <Route path="/auth" element={<UserPublicRoute><AuthPage /></UserPublicRoute>} />
          {/* <Route path="/forgot-password" element={<UserPublicRoute><ForgotPassword /></UserPublicRoute>} /> */}
          <Route path="/forgot-password" element={<ForgotPassword />} />
          {/* <Route path="/reset-password" element={<UserPublicRoute><ResetPassword /></UserPublicRoute>} /> */}
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/logout" element={<Logout />} />

          {/* Protected user routes */}
          <Route element={<PrivateRoute />}>
            <Route path="my-tours" element={<MyToursPage />} />
            <Route path="user/feedback" element={<Feedback />} />
            <Route path="tours/:tourId" element={<TourDetailsPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="tours/:tourId/booking/:bookingId" element={<BookingPage />} />
            <Route path="tours/:tourId/booking/:bookingId/ticket" element={<TicketPage />} />
          </Route>
        </Route>

        {/* Admin routes (no UserLayout) */}
        <Route path="/admin/*" element={<AdminRoutes />} />
      </Routes>
    </Router>
  );
}

export default App;
