import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogout() {
  const navigate = useNavigate();

  useEffect(() => {
    try {
      localStorage.removeItem("adminToken");
      // localStorage.removeItem("adminUser");
    } catch (err) {
      // ignore storage errors
    }
    navigate("/admin/login", { replace: true });
  }, [navigate]);

  return null;
}
