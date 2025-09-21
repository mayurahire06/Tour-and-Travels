import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import AdminRoutes from "./routes/AdminRoutes";
import Navbar from "./components/user/Navbar";
import HomePage from "./pages/user/HomePage";
import TourDetailsPage from "./pages/user/TourDetailsPage";
import MyToursPage from "./pages/user/MyToursPage";
import PrivateRoute from "./components/user/PrivateRoute";
import ProfilePage from "./pages/user/ProfilePage";
import AuthPage from "./pages/user/AuthPage";
import Logout from "./components/user/Logout";
import { AuthProvider } from "./AuthContext"; // Import the AuthProvider
import BookingPage from "./pages/user/BookingPage";
import TicketPage from "./pages/user/TicketPage";
import Feedback from "./components/user/Feedback";

function App() {
  return (
    <AuthProvider> {/* Wrap the app with AuthProvider */}
      <Router>
        <Navbar />
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route element={<PrivateRoute />}>
            <Route path="/my-tours" element={<MyToursPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/tours/:tourId" element={<TourDetailsPage />} />
            <Route path="/tours/:tourId/booking/:bookingId" element={<BookingPage />} />
            <Route path="/tours/:tourId/booking/:bookingId/ticket" element={<TicketPage />} />
            {/* <Route path="/user/feedback" element={<Feedback />} /> */}
          </Route>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:catId" element={<HomePage />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/admin/*" element={<AdminRoutes />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;