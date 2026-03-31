import { supabase } from "./supabase";

const ADMIN_KEY = "aj_admin_session";
const CUSTOMER_KEY = "aj_customer_session";

/* ================= ADMIN ================= */

export function loginAdmin(adminId: string) {
  sessionStorage.setItem(ADMIN_KEY, adminId);
}

export function logoutAdmin() {
  sessionStorage.removeItem(ADMIN_KEY);
}

export function isAdminLoggedIn() {
  return !!sessionStorage.getItem(ADMIN_KEY);
}

export async function validateAdminLogin(username: string, password: string) {
  const { data } = await supabase
    .from("billing_admin")
    .select("*")
    .eq("username", username)
    .eq("password", password)
    .maybeSingle();

  return data || null;
}

/* ================= CUSTOMER ================= */

export function loginPortal(customerId: string) {
  sessionStorage.setItem(CUSTOMER_KEY, customerId);
}

export function logoutPortal() {
  sessionStorage.removeItem(CUSTOMER_KEY);
}

export function getPortalCustomerId() {
  return sessionStorage.getItem(CUSTOMER_KEY);
}

export async function validateCustomerLogin(
  customerCode: string,
  password: string
) {
  const { data } = await supabase
    .from("billing_customers")
    .select("*")
    .eq("customer_code", customerCode)
    .eq("password", password)
    .maybeSingle();

  return data || null;
}