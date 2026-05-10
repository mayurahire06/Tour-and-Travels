import { Navigate, Outlet } from "react-router-dom";

export default function PrivateRoute() {
  const user = localStorage.getItem("user");
  return user ? <Outlet /> : <Navigate to="/auth" />;
}

// import { Navigate, Outlet } from "react-router-dom";

// const PrivateRoute = () => {
//   //{ children } was written as a prop here only
//   const token = localStorage.getItem("token");
//   const isAuthenticated = !!token; // Convert token to boolean
//   return isAuthenticated ? <Outlet /> : <Navigate to="/auth" />;
// };

// export default PrivateRoute;
