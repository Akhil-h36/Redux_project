import React from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks";

const ProtectedRoute = ({ children }) => {
  const { accessToken } = useAppSelector((state) => state.auth);
  
  if (!accessToken) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

export default ProtectedRoute;

export const PublicRoute = ({ children }) => {
  const { accessToken } = useAppSelector((state) => state.auth);
  
  if (accessToken) {
    return <Navigate to="/home" replace />;
  }
  
  return children;
};