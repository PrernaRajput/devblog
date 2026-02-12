import React from "react";
import {Navigate, Outlet, useLocation} from "react-router-dom";
import {useSelector} from "react-redux";
import {
  selectIsAuthenticated,
  selectAuthLoading,
  logout,
} from "../store/authSlice";

export default function AuthGuard() {
  const location = useLocation();

  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isLoading = useSelector(selectAuthLoading);

  // Optional: Prevent flicker while auth state initializes
  if (isLoading) {
    return <div>Checking authentication...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to='/login' state={{from: location}} replace />;
  }

  return <Outlet />;
}
