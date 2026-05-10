import { useNavigate } from "react-router-dom";
import React, { useEffect } from "react";

export default function Logout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("userId");

    // Dispatch custom event
    window.dispatchEvent(new Event("localStorageUserChanged")); // Notify other components of logout means user is null now

    // Navigate to home or login page
    navigate("/auth", { replace: true });
  };

  useEffect(() => {
    handleLogout();
  }, []);

  return null; // Or render a loading spinner/message if needed
}