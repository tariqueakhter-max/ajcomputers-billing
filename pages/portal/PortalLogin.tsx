import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function PortalLogin() {
  const navigate = useNavigate();

  const [customerCode, setCustomerCode] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!customerCode || !password) {
      alert("Enter credentials");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase
      .from("billing_customers")
      .select("*")
      .eq("customer_code", customerCode)
      .eq("password", password)
      .single();

    setLoading(false);

    if (error || !data) {
      alert("Invalid Customer ID or Password");
      return;
    }

    localStorage.setItem("portal_user", JSON.stringify(data));

    navigate("/ajcomputers_billing/portal/dashboard");
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.badge}>Secure Customer Access</div>

        <h2 style={styles.title}>
          Customer <span style={{ color: "#ff4ecd" }}>Login</span>
        </h2>

        <p style={styles.subtitle}>
          Access your connection & billing dashboard
        </p>

        <input
          type="text"
          placeholder="Customer ID (Mobile Number)"
          value={customerCode}
          onChange={(e) => setCustomerCode(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button
          onClick={handleLogin}
          style={styles.button}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div style={styles.footer}>
          <button onClick={() => navigate("/ajcomputers_billing")}>
            Home
          </button>
          <button onClick={() => navigate("/ajcomputers_billing/admin")}>
            Admin Login
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================
   🎨 PREMIUM STYLES
============================ */

const styles: any = {
  page: {
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background:
      "radial-gradient(circle at top left, #0f172a, #020617)",
  },

  card: {
    width: 380,
    padding: 30,
    borderRadius: 20,
    backdropFilter: "blur(20px)",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 0 40px rgba(0,0,0,0.6)",
    textAlign: "center",
  },

  badge: {
    fontSize: 12,
    color: "#ff4ecd",
    marginBottom: 10,
  },

  title: {
    margin: 0,
    fontSize: 26,
    fontWeight: 700,
  },

  subtitle: {
    fontSize: 13,
    opacity: 0.7,
    marginBottom: 20,
  },

  input: {
    width: "100%",
    padding: "12px 14px",
    marginBottom: 14,
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.05)",
    color: "#fff",
    outline: "none",
  },

  button: {
    width: "100%",
    padding: 12,
    borderRadius: 999,
    border: "none",
    background: "linear-gradient(90deg,#ff4ecd,#7c3aed)",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
    marginTop: 10,
  },

  footer: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 16,
    fontSize: 12,
    opacity: 0.8,
  },
};