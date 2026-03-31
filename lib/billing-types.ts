export type BillingCustomer = {
  id: string;

  // codes
  customer_code?: string;
  customerCode?: string;

  // basic
  customerName: string;
  mobileNumber: string;
  address?: string;

  // extra
  ispName?: string;
  copyNumber?: string;

  // plan
  planName?: string;
  planAmount?: number;
  planValidity?: number;
  planId?: string;

  // dates
  installationDate?: string;
  renewalDate?: string;
  expiryDate?: string;

  // billing
  currentDueAmount?: number;
  totalPaidAmount?: number;
  totalDueAmount?: number;

  // status
  status?: string;
  paymentDate?: string;

  // serial
  serialNumber?: number;

  // portal
  password?: string;
  portalPassword?: string;

  // ✅ FIX ADDED
  createdAt?: string;
  updatedAt?: string;
};