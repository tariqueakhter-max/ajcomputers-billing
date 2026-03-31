import { useState } from "react";
import type { BillingCustomer } from "../../lib/billing-types";

export default function RenewModal({
  customer,
  onClose,
}: {
  customer: BillingCustomer;
  onClose: () => void;
}) {
  const [amount, setAmount] = useState("");

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-title">Renew Plan</div>

        <div style={{ marginBottom: 10 }}>
          {customer.customerName}
        </div>

        <input
          placeholder="Received Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            width: "100%",
            padding: 10,
            borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.05)",
            color: "#fff",
          }}
        />

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>

          <button className="btn-primary">
            Confirm Renew
          </button>
        </div>
      </div>
    </div>
  );
}