import { Navigate, Outlet } from "react-router-dom";

export default function PortalProtectedRoute() {
  const user = localStorage.getItem("portal_user");

  if (!user) {
    return <Navigate to="/ajcomputers_billing/portal/login" replace />;
  }

  return <Outlet />;
}