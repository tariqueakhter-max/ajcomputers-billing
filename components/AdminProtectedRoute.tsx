import { Navigate, Outlet } from "react-router-dom";
import { isAdminLoggedIn } from "../lib/billing-auth";

export default function AdminProtectedRoute() {
  const isLoggedIn = isAdminLoggedIn();

  if (!isLoggedIn) {
    return (
      <Navigate
        to="/ajcomputers_billing/admin"
        replace
      />
    );
  }

  return <Outlet />;
}