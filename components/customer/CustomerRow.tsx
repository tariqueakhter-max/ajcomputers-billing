import { useState } from "react";
import { getStatus } from "../../lib/date-utils";

import PayModal from "./PayModal";
import RenewModal from "./RenewModal";
import EditModal from "./EditModal";
import CustomerDetailsDrawer from "./CustomerDetailsDrawer";

type Props = {
  c: any; // ✅ removed broken type dependency
  onRefresh?: () => void | Promise<void>;
};

export default function CustomerRow({ c, onRefresh }: Props) {
  const [showPay, setShowPay] = useState(false);
  const [showRenew, setShowRenew] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  // ✅ SAFE FALLBACKS
  const status = getStatus(c?.renewalDate, c?.planValidity || 30);
  const due = Number(c?.currentDueAmount ?? 0);

  return (
    <>
      <tr className="table-row glass">
        {/* PAY */}
        <td>
          <button
            className="pay-btn"
            onClick={() => setShowPay(true)}
            style={{
              borderRadius: "999px",
              padding: "6px 16px",
              background: "linear-gradient(135deg, #d4af37, #f5c86b)",
              color: "#000",
              fontWeight: "600",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(212,175,55,0.4)",
            }}
          >
            💰 Pay
          </button>
        </td>

        {/* CUSTOMER */}
        <td>
          <div className="name">{c?.customerName || "-"}</div>
          <div className="cid">
            ID: {c?.customer_code || c?.customerCode || c?.id || "--------"}
          </div>
        </td>

        {/* MOBILE */}
        <td>{c?.mobileNumber || "-"}</td>

        {/* PLAN */}
        <td>{c?.planName || "-"}</td>

        {/* EXPIRY */}
        <td>{c?.renewalDate || "-"}</td>

        {/* DUE */}
        <td>₹{due}</td>

        {/* STATUS */}
        <td>
          <span
            className={`status ${
              status === "EXPIRED"
                ? "expired"
                : due > 0
                ? "due"
                : "active"
            }`}
          >
            {status === "EXPIRED"
              ? "Expired"
              : due > 0
              ? "Due"
              : "Active"}
          </span>
        </td>

        {/* ACTIONS */}
        <td className="actions">
          <button onClick={() => setShowRenew(true)}>⚡ Renew</button>
          <button onClick={() => setShowEdit(true)}>✏️ Edit</button>
          <button onClick={() => setShowDetails(true)}>📄 Details</button>
        </td>
      </tr>

      {/* PAY MODAL */}
      {showPay && (
        <PayModal
          customer={c}
          onClose={() => setShowPay(false)}
          onSuccess={async () => {
            setShowPay(false);
            await onRefresh?.();
          }}
        />
      )}

      {/* RENEW MODAL */}
      {showRenew && (
        <RenewModal
          customer={c}
          onClose={() => setShowRenew(false)}
        />
      )}

      {/* EDIT MODAL */}
      {showEdit && (
        <EditModal
          customer={c}
          onClose={() => setShowEdit(false)}
        />
      )}

      {/* DETAILS */}
      {showDetails && (
        <CustomerDetailsDrawer
          customer={c}
          onClose={() => setShowDetails(false)}
        />
      )}
    </>
  );
}