import type { BillingCustomer } from "../../lib/billing-types";

export default function CustomerDetailsDrawer({
  customer,
  onClose,
}: {
  customer: BillingCustomer;
  onClose: () => void;
}) {
  return (
    <div className="drawer-overlay">
      <div className="drawer">
        {/* HEADER */}
        <div className="drawer-header">
          <h2>{customer.customerName}</h2>
          <button onClick={onClose}>✕</button>
        </div>

        {/* CONTENT */}
        <div className="drawer-content">
          <Info label="Customer ID" value={customer.customerCode} />
          <Info label="Mobile" value={customer.mobileNumber} />
          <Info label="Address" value={customer.address} />
          <Info label="Plan" value={customer.planName} />
          <Info label="Amount" value={`₹${customer.planAmount}`} />
          <Info label="Validity" value={`${customer.planValidity} days`} />
          <Info label="Renewal Date" value={customer.renewalDate} />
          <Info label="Due" value={`₹${customer.currentDueAmount}`} />
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }: any) {
  return (
    <div className="drawer-row">
      <div className="drawer-label">{label}</div>
      <div className="drawer-value">{value || "-"}</div>
    </div>
  );
}