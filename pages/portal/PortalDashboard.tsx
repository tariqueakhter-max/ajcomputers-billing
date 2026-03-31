import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function PortalDashboard() {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const session = JSON.parse(localStorage.getItem("portal_user") || "null");

  useEffect(() => {
    if (!session) {
      navigate("/ajcomputers_billing/portal/login");
      return;
    }

    loadCustomer();
  }, []);

  async function loadCustomer() {
    setLoading(true);

    const { data } = await supabase
      .from("billing_customers")
      .select("*")
      .eq("id", session.id)
      .single();

    setCustomer(data);
    setLoading(false);
  }

  function logout() {
    localStorage.removeItem("portal_user");
    navigate("/ajcomputers_billing/portal/login");
  }

  // 🔥 STATUS LOGIC
  function getStatus() {
    if (!customer) return "Unknown";

    if (Number(customer.current_due_amount) > 0) return "Due";

    const today = new Date();
    const expiry = new Date(customer.renewal_date);

    if (expiry < today) return "Expired";

    return "Active";
  }

  const status = getStatus();

  if (loading) return <div style={{ color: "#fff" }}>Loading...</div>;
  if (!customer) return <div>No customer found</div>;

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h2 style={{ margin: 0 }}>Customer Dashboard</h2>
          <p style={{ opacity: 0.6 }}>
            Welcome, {customer.customer_name}
          </p>
        </div>

        <button style={styles.logoutBtn} onClick={logout}>
          Logout
        </button>
      </div>

      {/* CARD */}
      <div style={styles.card}>
        <div style={styles.cardTop}>
          <div>
            <p style={styles.label}>Customer ID</p>
            <h3>{customer.customer_code}</h3>

            <p style={styles.label}>Plan</p>
            <h3>{customer.plan_name}</h3>
          </div>

          <div>
            <span
              style={{
                ...styles.status,
                background:
                  status === "Active"
                    ? "#16a34a"
                    : status === "Due"
                    ? "#f59e0b"
                    : "#ef4444",
              }}
            >
              {status}
            </span>
          </div>
        </div>

        <div style={styles.divider}></div>

        <div style={styles.row}>
          <div>
            <p style={styles.label}>Renewal Date</p>
            <h3>{customer.renewal_date}</h3>
          </div>

          <div>
            <p style={styles.label}>Due Amount</p>
            <h3
              style={{
                color:
                  Number(customer.current_due_amount) > 0
                    ? "#ef4444"
                    : "#22c55e",
              }}
            >
              ₹{customer.current_due_amount}
            </h3>
          </div>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div style={styles.actions}>
        <button style={styles.payBtn}>
          💰 Pay Now
        </button>

        <button
          style={styles.secondaryBtn}
          onClick={() =>
            navigate("/ajcomputers_billing/portal/change-password")
          }
        >
          🔒 Change Password
        </button>
      </div>
    </div>
  );
}

/* ============================
   🎨 PREMIUM STYLES
============================ */

const styles: any = {
  page: {
    minHeight: "100vh",
    padding: 40,
    background:
      "radial-gradient(circle at top left, #0f172a, #020617)",
    color: "#fff",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  logoutBtn: {
    padding: "8px 16px",
    borderRadius: 999,
    border: "none",
    background: "#ef4444",
    color: "#fff",
    cursor: "pointer",
  },

  card: {
    borderRadius: 20,
    padding: 30,
    backdropFilter: "blur(20px)",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 0 40px rgba(0,0,0,0.6)",
  },

  cardTop: {
    display: "flex",
    justifyContent: "space-between",
  },

  label: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 4,
  },

  status: {
    padding: "6px 12px",
    borderRadius: 999,
    fontSize: 12,
    color: "#fff",
  },

  divider: {
    height: 1,
    background: "rgba(255,255,255,0.1)",
    margin: "20px 0",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
  },

  actions: {
    display: "flex",
    gap: 16,
    marginTop: 30,
  },

  payBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 999,
    border: "none",
    background: "linear-gradient(90deg,#f59e0b,#f97316)",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
  },

  secondaryBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,0.2)",
    background: "transparent",
    color: "#fff",
    cursor: "pointer",
  },
};