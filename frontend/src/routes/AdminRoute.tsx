import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode"; // named import!

interface Props {
  children: JSX.Element;
}

const AdminRoute: React.FC<Props> = ({ children }) => {
  const location = useLocation();
  const token = localStorage.getItem("accessToken");

  if (!token) return <Navigate to="/login" replace state={{ from: location }} />;

  try {
    const decoded: { role: string } = jwtDecode(token); // works now
    return decoded.role === "admin" ? children : <Navigate to="/login" replace state={{ from: location }} />;
  } catch {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
};

export default AdminRoute;
