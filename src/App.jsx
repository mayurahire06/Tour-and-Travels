import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css"; // Assuming you have a global CSS file

//Admin imports
import AdminRoutes from "./routes/AdminRoutes";

// User imports
import Navbar from "./components/user/Navbar";
import HomePage from "./pages/user/HomePage";
import TourDetailsPage from "./pages/user/TourDetailsPage";
import MyToursPage from "./pages/user/MyToursPage";
import PrivateRoute from "./components/user/PrivateRoute";
import ProfilePage from "./pages/user/ProfilePage";
import AuthPage from "./pages/user/AuthPage";
import Logout from "./components/user/Logout";

// import TourDetailsPage from "./pages/user/TourDetailsPage";

function App() {
  // const loggedInUser = { name: "Mayur" };
  const loggedInUser = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null;

  return (
    <Router>
      <Navbar user={loggedInUser} />
      <Routes>
        {/* Public routes */}
        <Route index element={<HomePage />} />
        {/* <Route index element={<UserLayout />} /> */}
        <Route path="/auth" element={<AuthPage />} />

        {/* Protected routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/my-tours" element={<MyToursPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/tours/:tourId" element={<TourDetailsPage />} />
        </Route>

        <Route path="/" element={<HomePage />} />
        <Route path="/category/:catId" element={<HomePage />} />
        <Route path="/logout" element={<Logout />} />

        <Route path="/admin/*" element={<AdminRoutes />} />
        {/* This is for testing */}
        {/* <Route path="/api/categories" element={<CreateTourFrom />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
