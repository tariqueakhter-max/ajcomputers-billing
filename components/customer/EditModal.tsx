import { useState } from "react";
import type { BillingCustomer } from "../../lib/billing-types";

export default function EditModal({
  customer,
  onClose,
}: {
  customer: BillingCustomer;
  onClose: () => void;
}) {
  const [form, setForm] = useState({
    customerName: customer.customerName || "",
    mobileNumber: customer.mobileNumber || "",
    planName: customer.planName || "",
    planAmount: customer.planAmount || 0,
    planValidity: customer.planValidity || 30,
  });

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-title">✏️ Edit Customer</div>

        {/* FORM */}
        <div className="modal-form">
          <label>Customer Name</label>
          <input
            value={form.customerName}
            onChange={(e) =>
              setForm({ ...form, customerName: e.target.value })
            }
          />

          <label>Mobile Number</label>
          <input
            value={form.mobileNumber}
            onChange={(e) =>
              setForm({ ...form, mobileNumber: e.target.value })
            }
          />

          <label>Plan</label>
          <input
            value={form.planName}
            onChange={(e) =>
              setForm({ ...form, planName: e.target.value })
            }
          />

          <label>Plan Amount</label>
          <input
            type="number"
            value={form.planAmount}
            onChange={(e) =>
              setForm({ ...form, planAmount: Number(e.target.value) })
            }
          />

          <label>Validity (Days)</label>
          <input
            type="number"
            value={form.planValidity}
            onChange={(e) =>
              setForm({ ...form, planValidity: Number(e.target.value) })
            }
          />
        </div>

        {/* ACTIONS */}
        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>

          <button className="btn-primary">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}