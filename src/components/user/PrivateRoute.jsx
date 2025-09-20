import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  //{ children } was written as a prop here only
  const token = localStorage.getItem("token");
  const isAuthenticated = !!token; // Convert token to boolean
  return isAuthenticated ? <Outlet /> : <Navigate to="/auth" />;
};

export default PrivateRoute;
