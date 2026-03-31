import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import CustomerTable from "../../components/customer/CustomerTable";
import CustomerForm from "../../components/CustomerForm";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchCustomers();
  }, []);

  async function fetchCustomers() {
    setLoading(true);

    const { data, error } = await supabase
      .from("billing_customers")
      .select("*")
      .order("renewal_date", { ascending: true });

    console.log("RAW DATA FROM DB:", data);

    if (error) {
      console.error("SUPABASE ERROR:", error);
    } else {
      const formatted = (data || []).map((c) => ({
        id: c.id,

        // ✅ MATCH YOUR DB
        customerName: c.customer_name,
        mobileNumber: c.mobile_number,

        // ✅ HANDLE NULL DATES
        renewalDate: c.renewal_date || new Date().toISOString(),
        paymentDate: c.payment_date || null,

        // ✅ FIXED COLUMN NAME
        currentDueAmount: c.total_due_amount || 0,

        // ✅ USING YOUR ISP COLUMN AS PLAN (TEMP)
        planName: c.isp_name || "Basic Plan",
        planValidity: 30,

        // ✅ SAFE ID DISPLAY
        customer_code: c.id,
      }));

      console.log("FORMATTED DATA:", formatted);

      setCustomers(formatted);
    }

    setLoading(false);
  }

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <h2>Customers</h2>

        <button style={styles.addBtn} onClick={() => setShowAddModal(true)}>
          + Add Customer
        </button>
      </div>

      {/* DEBUG (you can remove later) */}
      <div style={styles.debugBox}>
        <pre>{JSON.stringify(customers, null, 2)}</pre>
      </div>

      {/* TABLE */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <CustomerTable
          customers={customers}
          onRefresh={fetchCustomers}
        />
      )}

      {/* ADD CUSTOMER MODAL */}
      {showAddModal && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.modal}>
            <CustomerForm
              onSuccess={() => {
                setShowAddModal(false);
                fetchCustomers();
              }}
            />

            <button
              style={styles.closeBtn}
              onClick={() => setShowAddModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles: any = {
  container: {
    padding: "20px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  addBtn: {
    padding: "10px 16px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  closeBtn: {
    marginTop: "10px",
    padding: "8px",
    border: "none",
    background: "#ddd",
    borderRadius: "6px",
    cursor: "pointer",
  },
  debugBox: {
    background: "#111",
    color: "#0f0",
    padding: "10px",
    marginBottom: "20px",
    borderRadius: "6px",
    fontSize: "11px",
    maxHeight: "150px",
    overflow: "auto",
  },
};

const modalStyles: any = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
  },
  modal: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    minWidth: "350px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
};