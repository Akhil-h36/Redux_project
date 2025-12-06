import React from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks";

const AdminProtectedRoute = ({ children }) => {
  const { adminAccessToken, adminUser } = useAppSelector((state) => state.auth);
  
  if (!adminAccessToken || !adminUser?.is_admin) {
    return <Navigate to="/admin/login" replace />;
  }
  
  return children;
};

export default AdminProtectedRoute;

export const AdminPublicRoute = ({ children }) => {
  const { adminAccessToken, adminUser } = useAppSelector((state) => state.auth);
  
  if (adminAccessToken && adminUser?.is_admin) {
    return <Navigate to="/admin/dashboard" replace />;
  }
  
  return children;
};