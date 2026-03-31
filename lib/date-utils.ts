function pad2(value: number) {
  return String(value).padStart(2, "0");
}

export function todayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = pad2(now.getMonth() + 1);
  const day = pad2(now.getDate());
  return `${year}-${month}-${day}`;
}

export function parseDateOnly(value?: string | null): Date | null {
  if (!value) return null;

  const parts = value.split("-");
  if (parts.length !== 3) return null;

  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);

  if (!year || !month || !day) return null;

  const date = new Date(year, month - 1, day);
  if (Number.isNaN(date.getTime())) return null;

  return date;
}

export function formatDateDisplay(value?: string | null) {
  const date = parseDateOnly(value);
  if (!date) return "-";

  const day = pad2(date.getDate());
  const month = pad2(date.getMonth() + 1);
  const year = date.getFullYear();

  return `${day}-${month}-${year}`;
}

export function addDays(dateString: string, days: number) {
  const date = parseDateOnly(dateString);
  if (!date) return "";

  date.setDate(date.getDate() + days);

  const year = date.getFullYear();
  const month = pad2(date.getMonth() + 1);
  const day = pad2(date.getDate());

  return `${year}-${month}-${day}`;
}

export function calculateExpiryDate(renewalDate: string, validityDays: number) {
  const safeValidity = Number(validityDays) || 0;
  if (!renewalDate || safeValidity <= 0) return "";
  return addDays(renewalDate, safeValidity - 1);
}

function resolveExpiryDate(dateOrRenewal?: string | null, validityDays?: number) {
  if (!dateOrRenewal) return "";
  if (typeof validityDays === "number") {
    return calculateExpiryDate(dateOrRenewal, validityDays);
  }
  return dateOrRenewal;
}

export function getDaysRemaining(dateOrRenewal?: string | null, validityDays?: number) {
  const expiryDate = resolveExpiryDate(dateOrRenewal, validityDays);
  const expiry = parseDateOnly(expiryDate);
  if (!expiry) return 0;

  const today = parseDateOnly(todayIsoDate());
  if (!today) return 0;

  expiry.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const diffMs = expiry.getTime() - today.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}

/**
 * Backward compatible behavior:
 * - getStatus(expiryDate) => "active" | "expired"
 * - getStatus(renewalDate, validityDays) => "ACTIVE" | "EXPIRED"
 */
export function getStatus(expiryDate?: string | null): "active" | "expired";
export function getStatus(
  renewalDate?: string | null,
  validityDays?: number
): "ACTIVE" | "EXPIRED";
export function getStatus(dateOrRenewal?: string | null, validityDays?: number) {
  const daysRemaining = getDaysRemaining(dateOrRenewal, validityDays);

  if (typeof validityDays === "number") {
    return daysRemaining < 0 ? "EXPIRED" : "ACTIVE";
  }

  return daysRemaining < 0 ? "expired" : "active";
}

export function isExpired(expiryDate?: string | null) {
  return getDaysRemaining(expiryDate) < 0;
}

export function isExpiringWithin(expiryDate: string, days: number) {
  const remaining = getDaysRemaining(expiryDate);
  return remaining >= 0 && remaining <= days;
}

export function isDueToday(expiryDate?: string | null) {
  return getDaysRemaining(expiryDate) === 0;
}