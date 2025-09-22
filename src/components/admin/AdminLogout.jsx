import React from "react";
import { useNavigate } from "react-router-dom";

const AdminLogout = () => {
  const navigate = useNavigate();
  navigate("/admin/login");
  return null;
};

export default AdminLogout;
