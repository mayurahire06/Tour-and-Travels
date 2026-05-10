import React from "react";
import { Navigate } from "react-router-dom";

export default function UserPublicRoute({ children }) {
  const user = localStorage.getItem("user");
  if (user) {
    return <Navigate to="/" replace />;
  }
  return children;
}
