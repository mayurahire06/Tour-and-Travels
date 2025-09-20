// components/PrivateRoute.js
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => { //{ children } was written as a prop here only
  const token = localStorage.getItem("token");
  const isAuthenticated = !!token;

//   return isAuthenticated ? children : <Navigate to="/api/users/login" />;
return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
