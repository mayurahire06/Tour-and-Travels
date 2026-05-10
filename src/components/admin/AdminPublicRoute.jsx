import React from "react";
import { Navigate } from "react-router-dom";

export default function AdminPublicRoute({ children }) {
  const adminToken = localStorage.getItem("adminToken");
  if (adminToken) {
    return <Navigate to="/admin/dashboard" replace />;
  }
  return children;
}


